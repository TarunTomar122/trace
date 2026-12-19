'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { trackFeedItemClicked, trackLandingCTAClicked, trackSponsoredToolClicked } from '@/lib/posthog';
import { recordSponsorClick } from '@/lib/sponsor-link';
import { faviconUrl } from '@/lib/topic-icons';
import { useSponsorView } from '@/lib/use-sponsor-view';
import type { ShowcaseEdition, ShowcaseSponsor, ShowcaseStory, ShowcaseTab } from '@/lib/landing-showcase';

// The homepage showcase's interactive parts: sponsor links (view and click
// counting, as on the feed and the brief pages) and the topic filters.

function SponsorName({ sponsor, position, feedDate }: { sponsor: ShowcaseSponsor; position: number; feedDate: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useSponsorView(ref, sponsor.id, 'home_landing');
  return (
    <a
      ref={ref}
      className="lsc-credit-name"
      href={sponsor.href}
      target="_blank"
      rel="noopener sponsored"
      referrerPolicy="origin"
      onClick={() => {
        trackFeedItemClicked(sponsor.id, 'promo', '');
        recordSponsorClick(sponsor.id, 'home_landing');
        trackSponsoredToolClicked({
          sponsorId: sponsor.id,
          title: sponsor.name,
          domain: sponsor.domain,
          placement: 'home_landing',
          position,
          feedDate: feedDate || undefined,
        });
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small sponsor icon */}
      <img src={sponsor.icon || faviconUrl(sponsor.domain)} alt="" width={23} height={23} decoding="async" />
      {sponsor.name}
      <span className="sr-only"> (sponsor, opens in a new tab)</span>
    </a>
  );
}

/** "Sponsored by" and each active sponsor, with its one line. Nothing when no one sponsors. */
export function SponsorCredit({ sponsors, feedDate }: { sponsors: ShowcaseSponsor[]; feedDate: string }) {
  if (!sponsors.length) return null;
  if (sponsors.length === 1) {
    const [sponsor] = sponsors;
    return (
      <div className="lsc-credit">
        <div className="lsc-credit-by">
          Sponsored by <SponsorName sponsor={sponsor} position={1} feedDate={feedDate} />
        </div>
        {sponsor.line && <p className="lsc-credit-line">{sponsor.line}</p>}
      </div>
    );
  }
  return (
    <div className="lsc-credit">
      <div className="lsc-credit-by">Sponsored by</div>
      <ul className="lsc-credit-list">
        {sponsors.map((sponsor, i) => (
          <li key={sponsor.id}>
            <SponsorName sponsor={sponsor} position={i + 1} feedDate={feedDate} />
            {sponsor.line && <p className="lsc-credit-line">{sponsor.line}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The story's picture, or a plain tile with its lane when there is none or it fails to load. */
function StoryImage({ story, className }: { story: ShowcaseStory; className: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  // An image that failed before hydration never fires onError again: check once it is attached.
  const checkLoaded = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0 && story.img) setFailed(story.img);
  };
  if (!story.img || failed === story.img) {
    return <span className={`${className} lsc-ph`} aria-hidden="true">{story.lane || 'Trace'}</span>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- third-party story images, as in the feed
    <img
      ref={checkLoaded}
      className={className}
      src={story.img}
      alt=""
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(story.img)}
    />
  );
}

/** Lane, then the outlet and how many sources covered it. */
function StoryMeta({ story }: { story: ShowcaseStory }) {
  if (!story.lane && !story.credit) return null;
  return (
    <p className="lsc-meta">
      {story.lane && <span className="lsc-lane">{story.lane}</span>}
      {story.lane && story.credit && <span aria-hidden="true"> · </span>}
      {story.credit && <span className="lsc-src">{story.credit}</span>}
    </p>
  );
}

function laneHref(tab: ShowcaseTab): string {
  return tab === 'all' ? '/feed' : `/feed?tab=${tab}`;
}

/** The topic filters, then the chosen one's lead story and up to four more beside it. */
export function EditionStories({ edition }: { edition: ShowcaseEdition }) {
  const [tab, setTab] = useState<ShowcaseTab>('all');
  const topic = edition.topics.find((t) => t.tab === tab) ?? edition.topics[0];
  if (!topic) return null;
  const shown = topic.stories.map((i) => edition.stories[i]).filter(Boolean);
  const [lead, ...rest] = shown;
  const more = tab === 'all' ? 'Read the full feed' : `More in ${topic.label}`;
  const track = (story: ShowcaseStory, position: number) => () =>
    trackLandingCTAClicked('showcase', 'edition_story', { story_id: story.id, topic: tab, position });

  return (
    <>
      <div className="lsc-bar">
        <div className="lsc-filters" role="group" aria-label="Filter stories by topic">
          {edition.topics.map((t) => (
            <button key={t.tab} type="button" aria-pressed={t.tab === tab} onClick={() => setTab(t.tab)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {lead ? (
          <div className="lsc-brief" data-count={shown.length}>
            <Link
              key={lead.id}
              className="lsc-lead"
              href={`/story/${encodeURIComponent(lead.id)}`}
              prefetch={false}
              onClick={track(lead, 1)}
            >
              <StoryImage story={lead} className="lsc-lead-img" />
              <div className="lsc-lead-copy">
                <StoryMeta story={lead} />
                <h3>{lead.title}</h3>
                {lead.dek && <p className="lsc-dek">{lead.dek}</p>}
              </div>
            </Link>
            {rest.length > 0 && (
              <ul className="lsc-list">
                {rest.map((story, i) => (
                  <li key={story.id}>
                    <Link
                      className="lsc-item"
                      href={`/story/${encodeURIComponent(story.id)}`}
                      prefetch={false}
                      onClick={track(story, i + 2)}
                    >
                      <StoryImage story={story} className="lsc-thumb" />
                      <div className="lsc-item-copy">
                        <StoryMeta story={story} />
                        <h3>{story.title}</h3>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="lsc-empty">
            {tab === 'all'
              ? 'Today’s stories are still coming in. The feed has the latest.'
              : `No ${topic.label} stories in today’s feed yet. The feed has the latest across every topic.`}
          </p>
        )}
      </div>
      <div className="lsc-more">
        <Link
          className="lsc-open"
          href={shown.length ? laneHref(tab) : '/feed'}
          prefetch={false}
          onClick={() => trackLandingCTAClicked('showcase', 'edition_more', { topic: tab })}
        >
          {shown.length ? more : 'Open the feed'}
        </Link>
      </div>
    </>
  );
}
