import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import DailySignup from '../../../brief/DailySignup';
import ShareBar from '../../../brief/ShareBar';
import { formatEditionDate, getDailyEdition, sourceHost } from '@/lib/daily-editions';
import { FEATURED_LABELS, featuredUrl, getFeaturedItem } from '@/lib/featured-items';
import { metadataTitle } from '@/lib/seo';
import { faviconUrl } from '@/lib/topic-icons';
import { displaySerif } from '@/lib/home-fonts';

// Ten minutes, like /brief: a just-featured item must not 404 for long.
export const revalidate = 600;

type Props = { params: Promise<{ date: string; id: string }> };

// Scoped to `.tf`, in the homepage's look (lib/trace-landing-css.ts). DailySignup
// and ShareBar keep their own /brief styling inside it.
const FEATURED_CSS = `
.tf{--ink:#121317;--text:#2b2e38;--dim:#535663;--mute:#686b78;--line:#e3e5ec;--blue:#1636c8;--blue-dark:#0d258f;--pale:#f3f5ff;--yellow:#fff093;--serif:var(--font-hp-serif),Georgia,serif;color:var(--ink);background:#fff;overflow-x:clip}
.tf :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:2px}
.tf .tf-art{width:min(700px,calc(100% - 40px));margin:0 auto;padding:clamp(36px,5vw,72px) 0 clamp(64px,8vw,104px)}
.tf .tf-mark{display:inline-block;padding:1px 6px;background:var(--yellow);font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650}
.tf .tf-when{margin-top:10px;color:var(--mute);font-size:15px}
.tf .tf-img{display:block;margin-top:clamp(24px,3vw,36px);border-radius:6px;overflow:hidden;background:var(--pale)}
.tf .tf-img img{display:block;width:100%;height:clamp(210px,40vw,380px);object-fit:cover;object-position:center 28%}
.tf h1{margin:clamp(24px,3vw,36px) 0 0;font:500 clamp(34px,4.6vw,56px)/1.04 var(--serif);letter-spacing:-.02em;text-wrap:balance;overflow-wrap:break-word}
.tf h1 a{color:inherit;text-decoration:none}
.tf h1 a:hover{color:var(--blue)}
.tf .tf-sum{margin-top:16px;font-size:clamp(18px,1.4vw,20px);line-height:1.6;color:var(--text);text-wrap:pretty}
.tf .tf-src{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:18px;color:var(--mute);font-size:14.5px}
.tf .tf-src img{width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px var(--line)}
.tf .tf-go{display:inline-flex;align-items:center;min-height:48px;margin-top:24px;padding:0 21px;border-radius:9px;background:var(--blue);color:#fff;font-size:15.5px;font-weight:600;text-decoration:none;transition:background-color .15s ease}
.tf .tf-go:hover{background:var(--blue-dark)}
.tf .tf-share{margin-top:20px}
.tf .tf-more{margin-top:clamp(48px,6vw,72px);padding-top:24px;border-top:1px solid var(--line);font-size:17px;line-height:1.65;color:var(--text)}
.tf .tf-more a{color:var(--blue);font-weight:600;text-decoration:underline;text-decoration-color:rgba(22,54,200,.32);text-underline-offset:3px}
.tf .tf-more a:hover{text-decoration-color:currentColor}
.tf .tf-signup{margin-top:24px;scroll-margin-top:84px}
@media (max-width:520px){.tf .tf-art{width:calc(100% - 32px)}}
@media (prefers-reduced-motion:reduce){.tf *{transition:none!important}}
`;

// Not indexed: each page is a title, one line and a link to someone else's
// work, so in search it would be a thin copy of the original. These pages are
// for sharing (the card on X, LinkedIn, Slack), and they still pass links on.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { date, id } = await params;
  const item = await getFeaturedItem(date, id);
  if (!item) return { title: metadataTitle('Featured on Trace') };

  const title = `Featured on Trace: ${item.title}`;
  // Share cards and search snippets cut long text anyway; keep it to a sentence or two.
  const summary = item.summary.length > 200 ? `${item.summary.slice(0, 197).trimEnd()}…` : item.summary;
  const description = summary || `Picked for Trace's ${FEATURED_LABELS[item.section]} on ${formatEditionDate(date)}.`;
  const url = featuredUrl(date, item.id);
  return {
    title: metadataTitle(`Featured: ${item.title}`),
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: { title, description, url, type: 'article', siteName: 'Trace' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function FeaturedItemPage({ params }: Props) {
  const { date, id } = await params;
  const [item, edition] = await Promise.all([getFeaturedItem(date, id), getDailyEdition(date).catch(() => null)]);
  if (!item) notFound();

  const label = FEATURED_LABELS[item.section];
  const host = sourceHost(item.url);
  // "simonwillison.net via Hacker News": the source is where Trace found it
  // (not repeated when it is the site itself, as with Product Hunt).
  const compact = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const via = item.source && !compact(host).startsWith(compact(item.source)) ? item.source : '';
  const url = featuredUrl(date, item.id);
  const cta = item.section === 'tools' ? `Open on ${host}` : `Read it on ${host}`;
  // Where the pick lives: Top articles is a feed tab; Tools sit beside the feed.
  const listHref = item.section === 'tools' ? '/feed' : '/feed?tab=top-articles';
  // Links out are rel="noopener" without noreferrer, so makers see Trace in
  // their referrers (origin only, per the site's Referrer-Policy).

  return (
    <div className={`tf ${displaySerif.variable} min-h-screen`}>
      <style>{FEATURED_CSS}</style>
      <PublicHeader subscribeHref="#subscribe" />

      <main>
        <article className="tf-art">
          <p className="tf-mark">Featured on Trace</p>
          <p className="tf-when">
            In Trace&apos;s {label} for <time dateTime={date}>{formatEditionDate(date)}</time>
          </p>

          {item.image && (
            <a href={item.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" className="tf-img">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote publisher thumbnails */}
              <img src={item.image} alt="" referrerPolicy="no-referrer" />
            </a>
          )}

          <h1>
            <a href={item.url} target="_blank" rel="noopener">{item.title}<span className="sr-only"> (opens in a new tab)</span></a>
          </h1>
          {item.summary && <p className="tf-sum">{item.summary}</p>}
          <p className="tf-src">
            {host && (
              // eslint-disable-next-line @next/next/no-img-element -- publisher favicon
              <img src={faviconUrl(host)} alt="" width={16} height={16} />
            )}
            <span>{host}</span>
            {via && <span>via {via}</span>}
            {item.signal && <span>{item.signal}</span>}
          </p>
          <a href={item.url} target="_blank" rel="noopener" className="tf-go">
            {cta}<span className="sr-only"> (opens in a new tab)</span>
          </a>

          <div className="tf-share">
            <ShareBar url={url} text={`Featured on Trace: ${item.title}`} event="featured_page_shared" />
          </div>

          <p className="tf-more">
            Trace reads 100+ tech sources every day and keeps what is worth your time.{' '}
            <Link href={listHref}>See the latest {label}</Link>
            , or the day&apos;s top stories in{' '}
            {/* A day's edition can be missing (a send that didn't run); then link the latest one. */}
            <Link href={edition ? `/brief/${date}` : '/brief'}>
              {edition ? `Trace Daily for ${formatEditionDate(date, 'short')}` : 'the latest Trace Daily'}
            </Link>
            .
          </p>

          {/* The header's Subscribe lands here (scroll-margin clears the sticky header). */}
          <div className="tf-signup" id="subscribe">
            <DailySignup
              source="featured_page"
              heading="Get Trace Daily"
              blurb="The stories that mattered in tech and AI, in your inbox every morning. Free, no account needed."
            />
          </div>
        </article>
      </main>

      <Footer variant="landing" />
    </div>
  );
}
