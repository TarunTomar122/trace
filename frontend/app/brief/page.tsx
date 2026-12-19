import type { Metadata } from 'next';
import Link from 'next/link';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import LandingHeroSignup from '@/components/feed-v2/LandingHeroSignup';
import { BRIEF_PAPER_CSS } from './brief-paper-css';
import { editionDay, editionTitle, groupByMonth } from './edition-dates';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { bodyParagraphs } from '@/lib/body-text';
import { formatEditionDate, listDailyEditions } from '@/lib/daily-editions';
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE, metadataTitle, SITE_BASE_URL } from '@/lib/seo';

export const revalidate = 600;

const TITLE = 'Trace Daily: the biggest stories in tech, every day';
const DESCRIPTION =
  'Every edition of Trace Daily: the ten stories that mattered in tech and AI each day, summarised. Free to read, free in your inbox.';

/** How many editions the archive lists; older ones are reached from an edition's "Earlier edition" link. */
const ARCHIVE_LIMIT = 90;
/** Headlines listed beside the story of the day. */
const ALSO_LIMIT = 9;

export const metadata: Metadata = {
  title: metadataTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_BASE_URL}/brief` },
  openGraph: { ...DEFAULT_OPEN_GRAPH, title: TITLE, description: DESCRIPTION, url: `${SITE_BASE_URL}/brief`, type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [DEFAULT_TWITTER_IMAGE] },
};

/** Summaries mark key names with **…**; the preview shows plain text. */
function plain(text: string): string {
  return text.split('**').join('');
}

export default async function DailyArchivePage() {
  const editions = await listDailyEditions(ARCHIVE_LIMIT);
  const [latest, ...past] = editions;
  const lead = latest?.stories[0];
  const leadSummary = lead ? plain(bodyParagraphs(lead.summary)[0] ?? '') : '';
  const latestHref = latest ? `/brief/${latest.date}` : '/brief';
  const oldest = editions.length >= ARCHIVE_LIMIT ? editions[editions.length - 1] : null;

  return (
    <div className={`bp ${HOME_FONT_VARS} min-h-screen`}>
      <style>{BRIEF_PAPER_CSS}</style>
      <PublicHeader subscribeHref="#subscribe" />

      <main>
        <header className="bp-wrap bp-nameplate">
          <div>
            <p className="bp-label">Free every morning</p>
            <h1>Trace Daily</h1>
            <p className="bp-dek">The day’s biggest tech and AI stories, in one short read. Every edition lives here.</p>
          </div>
          <section id="subscribe" aria-label="Subscribe to Trace Daily">
            <p className="bp-sub-title">Get the next one in your inbox.</p>
            <LandingHeroSignup
              placement="strip"
              inputId="subscribe-email"
              source="daily_page"
              submitLabel="Get the daily brief"
              placeholder="Your email address"
              showFinePrint={false}
            />
            <small className="bp-fine">
              100% free. Unsubscribe anytime. <a href="/terms">Terms</a> and <a href="/privacy-policy">privacy</a>.
            </small>
            <p className="bp-sub-more">
              Only want AI, or five stories instead of ten?{' '}
              <Link href="/brief/customize" className="bp-link">Make it yours</Link>
            </p>
          </section>
        </header>

        {!latest || !lead ? (
          <p className="bp-wrap bp-empty">The first edition is on its way. Check back tomorrow morning.</p>
        ) : (
          <>
            <section className="bp-wrap bp-front" aria-labelledby="latest-title">
              <div className="bp-front-head">
                <div>
                  {/* Not "Today's": the newest edition is yesterday's until each morning's send. */}
                  <p className="bp-label">Latest edition</p>
                  <h2 id="latest-title">
                    <Link href={latestHref}>{editionTitle(latest.stories.length)}</Link>
                  </h2>
                </div>
                <p className="bp-dateline">
                  <time dateTime={latest.date}>{formatEditionDate(latest.date)}</time>
                </p>
              </div>

              <div className="bp-front-grid">
                <article className="bp-lead">
                  <p className="bp-story-kicker is-lead"><span>Story of the day</span></p>
                  {lead.image && (
                    <Link href={`${latestHref}#story-1`} tabIndex={-1} aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element -- remote publisher thumbnails */}
                      <img src={lead.image} alt="" referrerPolicy="no-referrer" className="bp-lead-img" />
                    </Link>
                  )}
                  <h3><Link href={`${latestHref}#story-1`}>{lead.title}</Link></h3>
                  {leadSummary && <p className="bp-lead-sum">{leadSummary}</p>}
                </article>

                {latest.stories.length > 1 && (
                  <div className="bp-also">
                    <p className="bp-also-title">Also in this edition</p>
                    <ol>
                      {latest.stories.slice(1, 1 + ALSO_LIMIT).map((story, index) => (
                        <li key={story.url}>
                          <Link href={`${latestHref}#story-${index + 2}`}>{story.title}</Link>
                        </li>
                      ))}
                    </ol>
                    <div className="bp-also-cta">
                      <Link href={latestHref} className="bp-btn">Read all {latest.stories.length} stories</Link>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {past.length > 0 && (
              <section className="bp-wrap bp-archive" aria-labelledby="past-title">
                <div className="bp-archive-head">
                  <p className="bp-label">The archive</p>
                  <h2 id="past-title">Past editions</h2>
                </div>
                {groupByMonth(past).map((month) => (
                  <section key={month.key} className="bp-month" aria-labelledby={`month-${month.key}`}>
                    <h3 id={`month-${month.key}`}>{month.label}</h3>
                    <ol>
                      {month.editions.map((edition) => {
                        const top = edition.stories[0];
                        const { weekday, day } = editionDay(edition.date);
                        return (
                          <li key={edition.date}>
                            <Link href={`/brief/${edition.date}`} className={`bp-day${top?.image ? '' : ' no-img'}`}>
                              <time className="bp-day-date" dateTime={edition.date}>
                                <b>{day}</b> {weekday}
                              </time>
                              <span className="min-w-0">
                                <span className="bp-day-title">{top?.title ?? `Trace Daily, ${formatEditionDate(edition.date)}`}</span>
                                {edition.stories.length > 1 && (
                                  <span className="bp-day-more">and {edition.stories.length - 1} more {edition.stories.length === 2 ? 'story' : 'stories'}</span>
                                )}
                              </span>
                              {top?.image && (
                                // eslint-disable-next-line @next/next/no-img-element -- remote publisher thumbnails
                                <img src={top.image} alt="" loading="lazy" referrerPolicy="no-referrer" className="bp-day-img" />
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </section>
                ))}
                {oldest && (
                  <p className="bp-older">
                    Looking further back? Each edition links to the one before it, starting from{' '}
                    <Link href={`/brief/${oldest.date}`} className="bp-link">{formatEditionDate(oldest.date)}</Link>.
                  </p>
                )}
              </section>
            )}
          </>
        )}
      </main>

      <Footer variant="landing" />
    </div>
  );
}
