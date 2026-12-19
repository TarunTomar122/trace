// Sponsor links, shared by the feed, the brief pages and the daily email.
//
// Every sponsor click is counted twice, so the sponsor and Trace see the same
// traffic: the link carries UTM tags for the sponsor's own analytics, and a
// beacon to /api/tools/click adds it to our first-party count (the numbers on
// the sponsor's stats page), next to the PostHog event the caller sends. The
// daily email and the Chrome new-tab extension count through /api/tools/go.

export const SPONSOR_PLACEMENTS = ['desktop_tools', 'home_feed_end', 'pulse_mobile', 'brief_rail', 'home_landing', 'email', 'extension'] as const;
export type SponsorPlacement = (typeof SPONSOR_PLACEMENTS)[number];

/** How many sponsors show at once (feed, brief and email); a sale beyond this is refused. */
export const SPONSOR_SLOTS = 3;

/** The sponsor's URL with Trace's UTM tags; any tag the sponsor already set is kept. */
export function sponsorHref(url: string, placement: SponsorPlacement): string {
  try {
    const parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol)) return url;
    const tags = { utm_source: 'trace', utm_medium: 'sponsored', utm_campaign: 'trace_sponsor', utm_content: placement };
    for (const [key, value] of Object.entries(tags)) {
      if (!parsed.searchParams.has(key)) parsed.searchParams.set(key, value);
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

/** A sponsor's description as shown: first letter capitalised; what they submitted is unchanged. */
export function sponsorBlurb(text: string): string {
  const trimmed = (text || '').trim();
  return trimmed ? trimmed[0].toLocaleUpperCase('en-US') + trimmed.slice(1) : '';
}

/** Adds the click to the sponsor's count; survives the tab opening the sponsor's site. */
export function recordSponsorClick(sponsorId: string, placement: SponsorPlacement): void {
  try {
    const body = JSON.stringify({ id: sponsorId, placement });
    // text/plain: a beacon with a JSON type is refused by some browsers.
    if (typeof navigator !== 'undefined' && navigator.sendBeacon?.('/api/tools/click', new Blob([body], { type: 'text/plain' }))) return;
    void fetch('/api/tools/click', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
  } catch {
    // Counting must never get in the way of the click.
  }
}
