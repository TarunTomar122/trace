'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import LandingHeroSignup from '@/components/feed-v2/LandingHeroSignup';
import { isNewsletterSubscribed, onNewsletterSubscribed } from '@/lib/newsletter-local';
import { trackFeedItemClicked, trackSponsoredToolClicked } from '@/lib/posthog';
import { recordSponsorClick, sponsorBlurb, sponsorHref } from '@/lib/sponsor-link';
import { faviconUrl } from '@/lib/topic-icons';
import { useSponsorView } from '@/lib/use-sponsor-view';

// The edition page's right rail (wide screens): the sponsor cards, then the
// subscribe card. Client components only for the click tracking and for
// knowing whether this device already subscribed.

export type RailSponsor = { id: string; title: string; url: string; sub: string };

function domainOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

/** An active sponsor, as the feed's sponsor row shows it, in the rail's card style. */
export function RailSponsorCard({ sponsor, editionDate, position }: { sponsor: RailSponsor; editionDate: string; position: number }) {
  const domain = domainOf(sponsor.url);
  const ref = useRef<HTMLAnchorElement>(null);
  useSponsorView(ref, sponsor.id, 'brief_rail');
  return (
    <a
      ref={ref}
      className="bp-sponsor"
      href={sponsorHref(sponsor.url, 'brief_rail')}
      target="_blank"
      rel="noopener sponsored"
      referrerPolicy="origin"
      aria-label={`Sponsored: ${sponsor.title}. Visit website`}
      onClick={() => {
        trackFeedItemClicked(sponsor.id, 'promo', '');
        recordSponsorClick(sponsor.id, 'brief_rail');
        trackSponsoredToolClicked({
          sponsorId: sponsor.id,
          title: sponsor.title,
          domain,
          placement: 'brief_rail',
          position,
          feedDate: editionDate,
        });
      }}
    >
      <span className="bp-sponsor-head">
        {domain && (
          // eslint-disable-next-line @next/next/no-img-element -- sponsor favicon
          <img src={faviconUrl(domain)} alt="" width={20} height={20} loading="lazy" />
        )}
        <span className="bp-sponsor-title">{sponsor.title}</span>
      </span>
      {sponsor.sub && <span className="bp-sponsor-sub">{sponsorBlurb(sponsor.sub)}</span>}
      <span className="bp-sponsor-visit">Visit website</span>
    </a>
  );
}

/** The compact subscribe card; readers who already subscribed on this device get a pointer to customising. */
export function RailSubscribeCard() {
  // false on the server and until hydration; then this device's answer, live.
  const subscribed = useSyncExternalStore(onNewsletterSubscribed, isNewsletterSubscribed, () => false);
  // A signup from this card keeps the card's own "You're in" message and celebration.
  const [signedUpHere, setSignedUpHere] = useState(false);

  return (
    <div className="bp-rail-sub">
      {subscribed && !signedUpHere ? (
        <>
          <p className="bp-rail-title">You&rsquo;re subscribed</p>
          <p className="bp-rail-line">Pick your topics, how many stories, and how you read them.</p>
          <Link href="/brief/customize" className="bp-link">Make it yours</Link>
        </>
      ) : (
        <>
          <p className="bp-rail-title">Get this every morning</p>
          <p className="bp-rail-line">Catch up on tech and AI in one short email.</p>
          <div onSubmitCapture={() => setSignedUpHere(true)}>
            <LandingHeroSignup placement="box" source="daily_page" />
          </div>
        </>
      )}
    </div>
  );
}
