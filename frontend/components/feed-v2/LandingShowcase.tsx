import Link from 'next/link';
import { LANDING_SHOWCASE_CSS } from '@/lib/landing-showcase-css';
import type { ShowcaseEdition, ShowcaseSponsor } from '@/lib/landing-showcase';
import { EditionStories, SponsorCredit } from '@/components/feed-v2/LandingShowcaseParts';

/**
 * The homepage block right under the hero: who sponsors Trace, then a preview
 * of the day's feed (#edition): topic filters and the archive link, then a lead
 * story with its summary and up to four more beside it. Server-rendered with All
 * selected; the filters and the sponsor counting hydrate on the client.
 * Styles are its own (lib/landing-showcase-css.ts); the page passes it to
 * LandingScreen as `showcase`.
 */
export default function LandingShowcase({
  edition,
  sponsors,
  feedDate,
}: {
  edition: ShowcaseEdition;
  sponsors: ShowcaseSponsor[];
  feedDate: string;
}) {
  return (
    <div className="lsc">
      <style>{LANDING_SHOWCASE_CSS}</style>
      <SponsorCredit sponsors={sponsors} feedDate={feedDate} />
      <section id="edition" className="lsc-edition" aria-labelledby="lsc-edition-title">
        <div className="lsc-head">
          <p className="lsc-label">{edition.dateLabel || 'Latest stories'}</p>
          <h2 className="lsc-h2" id="lsc-edition-title">Today in tech</h2>
          <Link className="lsc-archive" href="/brief" prefetch={false} aria-label="Browse the archive"><span>Browse the </span>archive</Link>
        </div>
        <EditionStories edition={edition} />
      </section>
    </div>
  );
}
