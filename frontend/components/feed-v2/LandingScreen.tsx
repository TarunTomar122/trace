import type { ReactNode } from 'react';
import Link from 'next/link';
import LandingCtaLink from '@/app/LandingCtaLink';
import Footer from '@/components/Footer';
import PublicHeader from '@/components/PublicHeader';
import { BUY_ME_A_COFFEE_URL } from '@/lib/site-links';
import LandingHeroSignup from '@/components/feed-v2/LandingHeroSignup';
import LandingDeliveryTime from '@/components/feed-v2/LandingDeliveryTime';
import LandingSourcesSample from '@/components/feed-v2/LandingSourcesSample';
import { SPOT_AGENT, SPOT_BRIEF, SPOT_FEED, SPOT_TAB } from '@/components/feed-v2/landing-spot-art';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { TRACE_LANDING_CSS } from '@/lib/trace-landing-css';

const CHROME_URL = 'https://chromewebstore.google.com/detail/trace-ai-tech-news-in-eve/cblkklekbejbbpcaihfogdmaoofmikbk?utm_source=yourtrace&utm_medium=homepage';

/** The morning panorama, pre-rendered from the mockup's canvas (public/landing/morning-*.webp). */
const MORNING_SRCSET = '/landing/morning-1800.webp 1800w, /landing/morning-2400.webp 2400w, /landing/morning-3600.webp 3600w';

/** Shown on the page and sent as FAQPage structured data by app/(auth)/page.tsx. */
export const LANDING_FAQ = [
  { q: 'Is Trace free?', a: 'Yes. The feed, morning email, archives, bookmarks and agent access are all free.' },
  {
    q: 'What comes in the morning email?',
    a: 'You get ten stories by default, with summaries and original sources. You can choose 5, 10 or 15 stories, pick topics and switch to headlines only or include images.',
  },
  {
    q: 'Where do the stories come from?',
    a: 'Trace reads more than 100 sources, including tech publications, company announcements, research labs, Hacker News, Reddit, Product Hunt and GitHub.',
  },
  {
    q: 'How is Trace different from a news aggregator?',
    a: 'When several outlets report the same story, we group their reports, rank the story and give you one summary. You can open the original articles alongside it.',
  },
  { q: 'Can I read past editions?', a: 'Yes. Each daily edition has its own public link in the archive.' },
  { q: 'Where can I find popular discussions?', a: 'Open Top articles in the feed to see what people are reading and discussing across the tech community.' },
  { q: 'Is there an app?', a: 'You can use Trace on the web, get the Android app on Google Play or add Trace to Chrome.' },
  {
    q: 'Does Trace work with Claude or Cursor?',
    a: 'Yes. Claude, Cursor, Codex, OpenClaw and Hermes can read the feed through MCP. That connection only allows reading.',
  },
];

function Spot({ svg }: { svg: string }) {
  // Static, trusted SVG markup from landing-spot-art.ts.
  return <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: svg }} />;
}

export default function LandingScreen({ showcase }: { showcase?: ReactNode }) {
  return (
    <>
      {/* The shared site header and footer sit outside .tl so the landing's page styles stay off them. */}
      <PublicHeader subscribeHref="#subscribe" />
      <div className={`tl ${HOME_FONT_VARS}`}>
        <style>{TRACE_LANDING_CSS}</style>

        <main>
          <section className="hero" id="subscribe" aria-label="Trace Daily">
            <div className="pitch">
              <h1>Your <em>morning</em> in tech.</h1>
              <p>We read over 100 sources and bring you ten tech and AI stories in one five-minute email.</p>
              <LandingHeroSignup
                placement="strip"
                inputId="subscribe-email"
                submitLabel="Get the daily brief"
                placeholder="Your email address"
                showFinePrint={false}
              />
              <small>Free every day at <LandingDeliveryTime />. Unsubscribe anytime.</small>
            </div>
            <div className="view">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized art, stretched to the band like the mockup's canvas */}
              <img
                src="/landing/morning-2400.webp"
                srcSet={MORNING_SRCSET}
                sizes="(max-width: 720px) 132vw, 100vw"
                width={2400}
                height={736}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </section>

          {showcase}

          <section id="process" className="wash" aria-label="How Trace works">
            <LandingSourcesSample />
          </section>

          <section id="read" className="wrap block ways" aria-labelledby="read-title">
            <h2 id="read-title">Where do you read?</h2>
            <div className="methods">
              <article>
                <Spot svg={SPOT_BRIEF} />
                <div>
                  <h3>In your inbox</h3>
                  <p>Pick your topics and get 5, 10 or 15 stories in Trace Daily.</p>
                  <Link href="/brief/customize">Customize your brief</Link>
                </div>
              </article>
              <article>
                <Spot svg={SPOT_FEED} />
                <div>
                  <h3>In the feed</h3>
                  <p>Follow a topic, switch between Popular and Recent, and save stories for later.</p>
                  <LandingCtaLink href="/feed?utm_source=site&utm_medium=card" location="card">Explore the feed</LandingCtaLink>
                </div>
              </article>
              <article>
                <Spot svg={SPOT_TAB} />
                <div>
                  <h3>In a new tab</h3>
                  <p>See the latest headlines whenever you open a new Chrome tab.</p>
                  <a href={CHROME_URL} target="_blank" rel="noreferrer">
                    Add to Chrome<span className="sr-only"> (Chrome Web Store, opens in a new tab)</span>
                  </a>
                </div>
              </article>
              <article>
                <Spot svg={SPOT_AGENT} />
                <div>
                  <h3>With your AI agent</h3>
                  <p>Ask Claude or Cursor about the news with read-only access to Trace via MCP.</p>
                  <Link href="/agents">Connect your agent</Link>
                </div>
              </article>
            </div>
          </section>

          <section id="faq" className="wash" aria-labelledby="faq-title">
            <div className="wrap block faq">
              <div>
                <h2 id="faq-title">Questions?</h2>
                <p><Link href="/contact">Ask Tarat</Link></p>
              </div>
              <div>
                {LANDING_FAQ.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
                <div className="guide">
                  <Link href="/blog/daily-tech-news-summary-with-sources">See a sample story</Link>
                  <Link href="/compare">Compare news readers</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="wrap block end" aria-labelledby="end-title">
            <div className="invite">
              <h2 id="end-title">See you in the <em>morning.</em></h2>
              <LandingHeroSignup
                placement="box"
                submitLabel="Get the daily brief"
                placeholder="Your email address"
                showFinePrint={false}
              />
              <small>Free to read. <Link href="/terms">Terms</Link> and <Link href="/privacy-policy">privacy</Link>.</small>
            </div>
            <figure>
              <blockquote>
                “Trace is the first solo indie app I have built and launched. I read every bit of feedback I can get and
                genuinely love working on it, making Trace more useful, clearer, and more worth opening for the people who
                use it.”
              </blockquote>
              <figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/tarat-avatar.jpg" alt="" width={42} height={42} />
                <div>
                  <b>Tarat</b>, who builds Trace<br />
                  <a href={BUY_ME_A_COFFEE_URL} target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
                </div>
              </figcaption>
            </figure>
          </section>
        </main>
      </div>
      <Footer variant="landing" />
    </>
  );
}
