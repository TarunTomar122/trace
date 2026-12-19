import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import LandingHeroSignup from '@/components/feed-v2/LandingHeroSignup';
import ShareBar from '../ShareBar';
import BriefStory from '../BriefStory';
import EditionToc, { EditionJump, type TocGroup } from './EditionToc';
import { RailSponsorCard, RailSubscribeCard, type RailSponsor } from './EditionSubscribeRail';
import { getPromotedTools } from '@/lib/feed-view';
import { editionTitle } from '../edition-dates';
import { BRIEF_PAPER_CSS } from '../brief-paper-css';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { laneKicker } from '@/lib/newsletter-prefs';
import {
  formatEditionDate,
  getDailyEdition,
  isEditionDate,
  listEditionDates,
  neighbours,
  type DailyStory,
} from '@/lib/daily-editions';
import { metadataTitle, SITE_BASE_URL } from '@/lib/seo';

// Ten minutes: today's brief can come from the live feed until the morning
// edition is published, and a not-yet-published date must not 404 for long.
export const revalidate = 600;

type Props = { params: Promise<{ date: string }> };

/** "Story of the day" first, then one kicker each time the label changes. */
function kickerFor(stories: DailyStory[], index: number): string {
  if (index === 0) return 'Story of the day';
  // Editions from before the Top stories section label lanes "Top in …".
  const afterTop = stories.some((story) => story.lane === 'top');
  const label = laneKicker(stories[index].lane, afterTop);
  return index > 1 && laneKicker(stories[index - 1].lane, afterTop) === label ? '' : label;
}

/** The table of contents: stories under the same kickers the page shows, numbered from 1. */
function tocGroups(stories: DailyStory[]): TocGroup[] {
  const groups: TocGroup[] = [];
  stories.forEach((story, index) => {
    const label = kickerFor(stories, index);
    if (label || !groups.length) groups.push({ label: label || 'Stories', items: [] });
    groups[groups.length - 1].items.push({ n: index + 1, title: story.title });
  });
  return groups;
}

function editionUrl(date: string) {
  return `${SITE_BASE_URL}/brief/${date}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { date } = await params;
  const edition = isEditionDate(date) ? await getDailyEdition(date) : null;
  if (!edition) return { title: metadataTitle('Trace Daily'), robots: { index: false } };

  const title = `${editionTitle(edition.stories.length)} · ${formatEditionDate(date)}`;
  const description = edition.stories
    .slice(0, 3)
    .map((story) => story.title)
    .join(' · ');
  const url = editionUrl(date);
  return {
    title: metadataTitle(title),
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', siteName: 'Trace' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function DailyEditionPage({ params }: Props) {
  const { date } = await params;
  if (!isEditionDate(date)) notFound();
  const [edition, recent, sponsors] = await Promise.all([
    getDailyEdition(date),
    listEditionDates(400),
    getPromotedTools().catch(() => []), // the feed's active sponsors (cached 10 min), oldest purchase first
  ]);
  if (!edition) notFound();
  const railSponsors = sponsors as RailSponsor[];

  const { newer, older } = neighbours(recent.map((item) => item.date), date);
  const url = editionUrl(date);
  const toc = tocGroups(edition.stories);
  const shareText = `${editionTitle(edition.stories.length)} today (${formatEditionDate(date, 'short')}) via Trace`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${editionTitle(edition.stories.length)} · ${formatEditionDate(date)}`,
    url,
    datePublished: edition.published_at || `${date}T08:00:00+05:30`,
    isAccessibleForFree: true,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: edition.stories.map((story, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: story.title,
        url: story.url,
      })),
    },
  };

  return (
    <div className={`bp ${HOME_FONT_VARS} min-h-screen`}>
      <style>{BRIEF_PAPER_CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <PublicHeader subscribeHref="#subscribe" />

      <main>
        <div className="bp-wrap bp-ed-layout">
          {/* Wide screens: the contents column, left of the reading column. */}
          <aside className="bp-toc-col">
            <EditionToc groups={toc} />
          </aside>

          <article className="bp-ed">
            <header className="bp-ed-head">
              <p className="bp-label">Trace Daily</p>
              <h1>{editionTitle(edition.stories.length)}</h1>
              <p className="bp-dateline">
                <time dateTime={date}>{formatEditionDate(date)}</time>
                <span className="bp-dot" aria-hidden="true">·</span>
                <Link href="/brief">All editions</Link>
              </p>
              <div className="bp-ed-tools">
                <p className="bp-ed-invite">
                  Free in your inbox every morning.{' '}
                  <a href="#subscribe" className="bp-link">Subscribe</a>
                </p>
                <ShareBar url={url} text={shareText} variant="links" />
              </div>
            </header>
            <EditionJump groups={toc} />

            {/* One reading column; one label per topic run. */}
            <ol className="bp-stories">
              {edition.stories.map((story, index) => (
                <li key={story.url} id={`story-${index + 1}`} data-story={index + 1}>
                  <BriefStory story={story} kicker={kickerFor(edition.stories, index)} lead={index === 0} eager={index < 2} />
                </li>
              ))}
            </ol>
          </article>

          {/* Widest screens: the sponsors, then the subscribe card, beside the stories. */}
          <aside className="bp-rail-col" aria-label="Sponsor and subscribe">
            <div className="bp-rail">
              {/* One label for the group; each card still says "Sponsored" to screen readers. */}
              {railSponsors.length > 0 && <p className="bp-rail-label">Sponsored</p>}
              {railSponsors.map((sponsor, index) => (
                <RailSponsorCard key={sponsor.id} sponsor={sponsor} editionDate={date} position={index + 1} />
              ))}
              <RailSubscribeCard />
            </div>
          </aside>
        </div>

        <section className="bp-band" id="subscribe" aria-labelledby="join-title">
          <div className="bp-wrap bp-join">
            <div>
              <p className="bp-label">Trace Daily</p>
              <h2 id="join-title">Get this in your inbox every <em>morning.</em></h2>
              <p className="bp-join-sub">The day’s biggest tech and AI stories in one short email. Free, no account needed.</p>
            </div>
            <div>
              <LandingHeroSignup
                placement="box"
                inputId="subscribe-email"
                source="daily_page"
                submitLabel="Get the daily brief"
                placeholder="Your email address"
              />
              <p className="bp-join-more">
                Want only AI and robotics, or five stories instead of ten?{' '}
                <Link href="/brief/customize" className="bp-link">Build your own brief</Link>.
                {' '}Rather follow the news as it breaks?{' '}
                {/* A full page load, as in the site footer: the feed is its own app. */}
                <a href="/feed" className="bp-link">Open the feed</a>.
              </p>
            </div>
          </div>
        </section>

        <nav className="bp-wrap bp-pager" aria-label="Other editions">
          {older ? (
            <Link href={`/brief/${older}`} className="bp-pager-edge">
              Earlier edition
              <b>{formatEditionDate(older, 'short')}</b>
            </Link>
          ) : <span />}
          <Link href="/brief" className="bp-btn bp-btn-soft bp-pager-all">All editions</Link>
          {newer ? (
            <Link href={`/brief/${newer}`} className="bp-pager-edge bp-pager-next">
              Later edition
              <b>{formatEditionDate(newer, 'short')}</b>
            </Link>
          ) : <span />}
        </nav>
      </main>

      <Footer variant="landing" />
    </div>
  );
}
