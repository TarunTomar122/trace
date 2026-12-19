import LandingDeliveryTime from '@/components/feed-v2/LandingDeliveryTime';
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { CONTACT_EMAIL, GITHUB_REPO_URL } from '@/lib/site-links';
import { DEFAULT_OPEN_GRAPH } from '@/lib/seo';

const DESCRIPTION =
  'Who builds Trace, how its daily stories are picked and written, and how the comparisons on this site are put together.';

export const metadata: Metadata = {
  title: 'About Trace',
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.yourtrace.online/about' },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: 'About Trace',
    description: DESCRIPTION,
    url: 'https://www.yourtrace.online/about',
    type: 'profile',
  },
  twitter: { card: 'summary_large_image', title: 'About Trace', description: DESCRIPTION },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Tarun Tomar',
  url: 'https://www.yourtrace.online/about',
  sameAs: ['https://x.com/tarat_211'],
  worksFor: { '@type': 'Organization', name: 'Trace', url: 'https://www.yourtrace.online' },
};

export default function AboutPage() {
  return (
    <LegalPageShell activeTab="about" title={<>About <em>Trace</em></>} subtitle="A free daily read of the tech and AI news that matters.">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <section>
        <h2>Who makes it</h2>
        <p>
          Trace is built and run by Tarun Tomar, a developer who wanted one short, sourced read of the day&rsquo;s tech news instead of a dozen
          tabs and newsletters. The guides and comparisons on this site are written by him. You can reach him at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or on{' '}
          <a href="https://x.com/tarat_211" target="_blank" rel="noopener noreferrer">X</a>.
        </p>
      </section>

      <section>
        <h2>How the daily stories are made</h2>
        <p>
          Every morning Trace reads more than 100 tech sources. Reports about the same event are grouped into one story, so a launch covered by
          ten outlets shows up once, with a link to each report. The summaries are written with AI from that linked reporting, and stories are
          ordered by how much they matter to people who build and invest in tech. The result is the <Link href="/feed">web feed</Link>{' '}
          and a daily email at <LandingDeliveryTime />, with past editions in the <Link href="/brief">brief archive</Link>.
        </p>
        <p>
          AI summaries can get things wrong. Every story links its sources so you can check, and a reply to the email reaches a person who fixes it.
        </p>
      </section>

      <section>
        <h2>Free and open source</h2>
        <p>
          Trace is free, with no paid tier. Its code is open source under the AGPL
          {GITHUB_REPO_URL ? (
            <>
              {' '}on <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
            </>
          ) : null}
          . A few labelled sponsor slots in the feed and email help cover hosting.
        </p>
      </section>

      <section>
        <h2>How our comparisons are written</h2>
        <p>
          We make Trace, so in our comparisons it is listed separately from the tools we compare and never ranked among them. Prices, free-plan
          limits and features come from each product&rsquo;s own public pages at the time a guide is updated; the date at the top of a guide is
          the last time it was revised. Sponsors don&rsquo;t pay for placement in any guide. If something is out of date, email us and we&rsquo;ll fix it.
        </p>
      </section>
    </LegalPageShell>
  );
}
