// The homepage's sponsor credit and edition preview: which real feed stories
// each topic filter shows, and how each active sponsor is credited. Pure (no
// Next or Firebase imports, relative .ts imports) so node --test can run it.

import { selectBigThings } from './big-things.ts';
import { rankStoriesForProfile } from './feed-ranking.ts';
import { sponsorBlurb, sponsorHref } from './sponsor-link.ts';

/** The preview's filters, in order; `tab` is the feed lane each one opens. */
export const SHOWCASE_TOPICS = [
  { label: 'All', tab: 'all' },
  { label: 'AI', tab: 'ai' },
  { label: 'Markets', tab: 'markets' },
  { label: 'Tech', tab: 'tech' },
  { label: 'Startups', tab: 'startups' },
  { label: 'Robotics', tab: 'robotics' },
  { label: 'Design', tab: 'ux-design' },
] as const;

export type ShowcaseTab = (typeof SHOWCASE_TOPICS)[number]['tab'];

/** Stories each filter shows: a lead and up to four more beside it. */
export const SHOWCASE_PER_TOPIC = 5;

const LANE_LABELS: Record<string, string> = Object.fromEntries(
  SHOWCASE_TOPICS.filter((t) => t.tab !== 'all').map((t) => [t.tab, t.label]),
);

/** The fields of a feed story the preview reads (FeedStory has them all). */
export type ShowcaseSourceStory = {
  id: string;
  title: string;
  img?: string | null;
  cat: string;
  sources: string[];
  ts: number;
  rank?: number;
  sendWorthy?: number | null;
  laneDetail?: string;
  importance?: number;
  release?: boolean;
  tags?: string[];
  url?: string;
  body?: string;
  /** The outlet credited with the story (the one that reported it first). */
  source?: string;
};

/** What the browser gets per story: only what the card shows. */
export type ShowcaseStory = {
  id: string;
  title: string;
  img: string | null;
  /** The feed lane's label ('AI'); '' for a lane without a filter. */
  lane: string;
  /** 'Reuters · 4 sources', 'Reuters', '2 sources' or ''. */
  credit: string;
  /** One or two whole sentences of the story's own summary, for a story that leads a filter; '' otherwise. */
  dek: string;
};

export type ShowcaseEdition = {
  /** "Wednesday, 16 December 2026", the feed day the stories are from; '' when unknown. */
  dateLabel: string;
  /** Each story once; `topics` points into it, so a story in two filters ships once. */
  stories: ShowcaseStory[];
  /** The filters in order, each with the indexes of its stories. */
  topics: Array<{ tab: ShowcaseTab; label: string; stories: number[] }>;
};

export type ShowcaseSponsor = {
  id: string;
  name: string;
  /** The sponsor's URL with Trace's UTM tags for this placement. */
  href: string;
  domain: string;
  /** One short line on what the sponsor gives readers; '' when there is none. */
  line: string;
  /** Our own copy of the sponsor's icon, when we have one; otherwise the site's favicon. */
  icon: string | null;
};

/** The feed day ('2026-12-16') as the preview's label: 'Wednesday, 16 December 2026'. */
export function showcaseDateLabel(feedDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(feedDate)) return '';
  const date = new Date(`${feedDate}T12:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== feedDate) return '';
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(date);
  return `${part({ weekday: 'long' })}, ${part({ day: 'numeric' })} ${part({ month: 'long' })} ${part({ year: 'numeric' })}`;
}

function storyCredit(story: ShowcaseSourceStory): string {
  const outlet = String(story.source || '').trim();
  const count = new Set(story.sources || []).size;
  const sources = count > 1 || (count === 1 && !outlet) ? `${count} source${count === 1 ? '' : 's'}` : '';
  return [outlet, sources].filter(Boolean).join(' · ');
}

const DEK_MAX = 240;
const DEK_SENTENCE_MAX = 280;

/** Sentence ends, as the feed cards split them (storyDek in RetentionPanels): a stop after a
 * lowercase letter, digit, % or ), any closing quotes, then a space and a capital. */
function splitSentences(text: string): string[] {
  return text
    .replace(/([a-z0-9%)][.!?]["'\u201d\u2019)\]]*)\s+(?=[A-Z"\u201c(])/g, '$1\u0000')
    .split('\u0000')
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Ends like a finished sentence, not a source's cut-off "…" or "...". */
function isWholeSentence(sentence: string): boolean {
  return /[.!?]["'\u201d\u2019)\]]*$/.test(sentence) && !/(?:\.\.\.|\u2026)["'\u201d\u2019)\]]*$/.test(sentence);
}

/**
 * The lead story's summary: the feed card's dek rules (storyDek) with a stricter end. A first
 * sentence that only restates the headline is skipped; then one or two whole sentences up to
 * DEK_MAX characters. Never cut mid-sentence: no whole sentence means no summary ('').
 */
export function showcaseDek(title: string, body: string): string {
  const raw = String(body || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  if (!raw) return '';
  let sentences = splitSentences(raw);
  const words = (text: string) => new Set(text.toLowerCase().match(/[a-z0-9$.]{4,}/g) || []);
  const titleWords = words(title || '');
  if (sentences.length > 1 && titleWords.size) {
    const first = words(sentences[0]);
    const shared = [...first].filter((w) => titleWords.has(w)).length;
    const leansBack = /^(?:The|This|These|That|Those|It|Its|They|Their|He|She|Both|Most|Many|Some)\b/.test(sentences[1]);
    const titleNumbers = new Set(String(title || '').match(/\d[\d,.]*/g) || []);
    const addsNumber = (sentences[0].match(/\d[\d,.]*/g) || []).some((n) => !titleNumbers.has(n));
    if (first.size && !leansBack && !addsNumber && shared / Math.min(first.size, titleWords.size) >= 0.6) {
      sentences = sentences.slice(1);
    }
  }
  const picked: string[] = [];
  for (const sentence of sentences) {
    if (picked.length === 2 || !isWholeSentence(sentence)) break;
    const next = [...picked, sentence].join(' ');
    if (picked.length ? next.length > DEK_MAX : next.length > DEK_SENTENCE_MAX) break;
    picked.push(sentence);
  }
  return picked.join(' ');
}

/**
 * The preview: All is Home's own pick for a signed-out reader (the day's big
 * things, selectBigThings), and each lane is that lane's tab in the feed
 * (rankStoriesForProfile with no profile). The first of each is the lead.
 * Stories without an id or headline are skipped; a lane with none today gets
 * an empty list.
 */
export function buildShowcaseEdition(
  feedStories: ShowcaseSourceStory[],
  feedDate: string,
  now: number = Date.now(),
): ShowcaseEdition {
  const usable = feedStories.filter((s) => s && typeof s.id === 'string' && s.id.trim() && typeof s.title === 'string' && s.title.trim());
  const stories: ShowcaseStory[] = [];
  const index = new Map<string, number>();
  const add = (story: ShowcaseSourceStory, lead: boolean): number => {
    const title = story.title.trim();
    let at = index.get(story.id);
    if (at === undefined) {
      stories.push({ id: story.id, title, img: story.img || null, lane: LANE_LABELS[story.cat] || '', credit: storyCredit(story), dek: '' });
      at = stories.length - 1;
      index.set(story.id, at);
    }
    // Only a lead shows its summary, so only leads ship one.
    if (lead && !stories[at].dek) stories[at].dek = showcaseDek(title, String(story.body || ''));
    return at;
  };

  const topics = SHOWCASE_TOPICS.map(({ tab, label }) => {
    const picked = tab === 'all'
      ? selectBigThings(usable, { count: SHOWCASE_PER_TOPIC, now })
      : rankStoriesForProfile(usable.filter((s) => s.cat === tab), {}, { now });
    return { tab, label, stories: picked.slice(0, SHOWCASE_PER_TOPIC).map((story, i) => add(story, i === 0)) };
  });
  return { dateLabel: showcaseDateLabel(feedDate), stories, topics };
}

// Sponsors who gave us their own icon and a line written for this spot.
const OWN_CREDIT: Record<string, { icon: string; line: string }> = {
  'trovemarks.com': { icon: '/sponsors/trovemarks.png', line: 'Turn your bookmarks into collections you can share.' },
};

const MAX_LINE = 90;

/** A sponsor's own description, cut to one short line at a word. */
function shortLine(text: string): string {
  const line = sponsorBlurb(text).replace(/\s+/g, ' ');
  if (line.length <= MAX_LINE) return line;
  const cut = line.slice(0, MAX_LINE + 1);
  const space = cut.lastIndexOf(' ');
  return `${cut.slice(0, space > 40 ? space : MAX_LINE).replace(/[\s,.;:–—-]+$/, '')}…`;
}

/** Active sponsors (getPromotedTools, oldest purchase first) as the homepage credits them. */
export function showcaseSponsors(promoted: Array<{ id?: unknown; title?: unknown; url?: unknown; sub?: unknown }>): ShowcaseSponsor[] {
  const out: ShowcaseSponsor[] = [];
  for (const p of promoted || []) {
    const id = String(p?.id || '');
    const name = String(p?.title || '').trim();
    const url = String(p?.url || '');
    let domain = '';
    try {
      const parsed = new URL(url);
      if (!/^https?:$/.test(parsed.protocol)) continue;
      domain = parsed.hostname.replace(/^www\./, '');
    } catch {
      continue;
    }
    if (!id || !name || !domain) continue;
    const own = Object.prototype.hasOwnProperty.call(OWN_CREDIT, domain) ? OWN_CREDIT[domain] : null;
    out.push({
      id,
      name,
      href: sponsorHref(url, 'home_landing'),
      domain,
      line: own?.line || shortLine(String(p?.sub || '')),
      icon: own?.icon || null,
    });
  }
  return out;
}
