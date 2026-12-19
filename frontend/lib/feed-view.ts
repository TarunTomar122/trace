import { unstable_cache } from 'next/cache';
import type { FeedStory, PulseItem } from '@/components/feed-v2/FeedApp';
import { parseHeadlines, type HeadlineRef } from '@/lib/story-headlines';
import { timeAgo } from '@/lib/time-ago';

export { timeAgo };
import { imageUrlHasPlaceholderToken } from './media-url';
import { isSameHeadline, isSameReleaseLine, isSameStoryTitle } from '@/lib/feed-story-dedupe';
import { canonicalUrlKey } from '@/lib/feed-dedupe';
import { slotsFromRankedItems } from '@/lib/feed-topic-order';
import { filterSendWorthyTopics, rejectedStoryUrls } from './feed-value';
import { decodeHtmlEntities } from './feed-article-text';
import { canonicalLane } from './feed-links';
import { toDateMaybe } from './subscription-access';
import { SPONSOR_SLOTS } from './sponsor-link';
import { feedFixtureSnapshot } from './feed-fixture';
import { outletName } from './outlet-names';

// Server-side feed data builders shared by /feed (FeedScreen) and
// /story/[id] (shared article page renders the real feed chrome).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Doc = Record<string, any>;

// Shared request cache. Its 10 minutes also caps how often the cached /feed
// and /story pages rebuild (each rebuild is an ISR write; the pipeline only
// refreshes every 20 minutes), so keep it in step with their `revalidate`.
const getCachedFeed = unstable_cache(
  async (): Promise<{ date: string; data: Doc; previous?: Doc } | null> => {
    try {
      const { adminFirestore } = await import('@/lib/firebase-admin');
      if (!adminFirestore) return null;
      const ref = adminFirestore.collection('v3_user_feeds').doc('_global').collection('daily');
      const snap = (await feedFixtureSnapshot()) ?? await ref.orderBy('__name__', 'desc').limit(5).get();
      let picked: { date: string; data: Doc; previous?: Doc } | null = null;
      let previous: Doc | null = null;
      let pulseDoc: Doc | null = null;
      const hasPulse = (data: Doc) => {
        const dev = data.daily_pulse_roles?.developer;
        return Boolean(dev && ((dev.tools || []).length > 0 || (dev.discussions || []).length > 0 || (dev.blogs || []).length > 0));
      };
      for (const doc of snap.docs) {
        const data = doc.data();
        if (picked && !previous && (data.trending || []).length > 0) previous = data;
        if (!picked && (data.trending || []).length > 0) picked = { date: doc.id, data };
        if (!pulseDoc && hasPulse(data)) pulseDoc = data;
        if (picked && pulseDoc && previous) break;
      }
      if (!picked) return null;
      // Only the sections the carry-over reads: the cached doc stays well under Next's 2 MB limit.
      if (previous) picked.previous = { trending: previous.trending, trending_topics: previous.trending_topics };
      // After midnight the new day's doc has trending long before the
      // 3-hourly pulse merges its sections in — backfill pulse from the
      // newest doc that has it (same as mobile's snapshot merge).
      if (pulseDoc && pulseDoc !== picked.data && !hasPulse(picked.data)) {
        picked = { date: picked.date, data: { ...picked.data, daily_pulse_roles: pulseDoc.daily_pulse_roles } };
      }
      return picked;
    } catch (error) {
      // Thrown, not returned: unstable_cache doesn't store a throw, so a
      // Firestore blip isn't remembered for the next 10 minutes.
      console.error('[feed-view] failed to load global feed:', error);
      throw error;
    }
  },
  ['global-feed-v2'],
  { revalidate: 600 },
);

export const PROMOTED_TOOLS_TAG = 'promoted-tools';

export const getPromotedTools = unstable_cache(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async (): Promise<any[]> => {
    try {
      const { adminFirestore } = await import('@/lib/firebase-admin');
      if (!adminFirestore) return [];
      const snap = await adminFirestore.collection('promoted_tools').where('status', '==', 'active').get();
      const now = Date.now();
      return snap.docs
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((d: any) => ({ id: d.id, ...(d.data() as Doc) }))
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .filter((t: any) => {
          const ms = toDateMaybe(t.expires_at)?.getTime() || 0;
          return !ms || ms > now;
        })
        // Oldest purchase first: an earlier sponsor keeps its spot when a new one buys in.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .sort((a: any, b: any) => (toDateMaybe(a.created_at)?.getTime() || 0) - (toDateMaybe(b.created_at)?.getTime() || 0))
        .slice(0, SPONSOR_SLOTS)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((t: any) => ({ id: t.id, title: t.title || '', url: t.url || '#', sub: t.subtext || '' }));
    } catch (error) {
      // Thrown so a failed read isn't cached as "no sponsors"; callers catch.
      console.error('[feed-view] failed to load sponsors:', error);
      throw error;
    }
  },
  ['promoted-tools'],
  // A new sponsor shows within 10 minutes; the payment webhook also clears
  // this tag so a purchase shows at once.
  { revalidate: 600, tags: [PROMOTED_TOOLS_TAG] },
);

// Unique visitors to yourtrace.online over the last 30 days (PostHog
// $pageview), falling back to the signed-in monthly-active count from Firestore.
async function monthlyActiveCount(): Promise<number> {
  try {
    const { adminFirestore } = await import('@/lib/firebase-admin');
    if (!adminFirestore) return 0;
    const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const snap = await adminFirestore
      .collection('user_profiles')
      .where('lastActiveAt', '>', monthAgo)
      .count()
      .get();
    return snap.data().count || 0;
  } catch {
    return 0;
  }
}

let cachedPhProject: string | null = null;

async function siteVisitorsLast30Days(): Promise<number> {
  const personalKey = process.env.POSTHOG_PERSONAL_API_KEY;
  if (!personalKey) return 0;
  const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com').replace(/\/$/, '');
  try {
    if (!cachedPhProject) {
      const res = await fetch(`${host}/api/projects/`, {
        headers: { Authorization: `Bearer ${personalKey}` },
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) return 0;
      const data = await res.json();
      const id = data?.results?.[0]?.id;
      if (!id) return 0;
      cachedPhProject = String(id);
    }
    const res = await fetch(`${host}/api/projects/${cachedPhProject}/query/`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${personalKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: {
          kind: 'HogQLQuery',
          query:
            "SELECT count(DISTINCT distinct_id) AS visitors FROM events WHERE event = '$pageview' AND timestamp >= now() - INTERVAL 30 DAY AND timestamp < now() AND properties.$host ILIKE '%yourtrace.online%'",
        },
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) return 0;
    const data = await res.json();
    const n = Number(data?.results?.[0]?.[0]);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
  } catch {
    return 0;
  }
}

const getMonthlyReach = unstable_cache(
  async (): Promise<number> => {
    const visitors = await siteVisitorsLast30Days();
    if (visitors > 0) return visitors;
    return monthlyActiveCount();
  },
  ['monthly-reach-v2'],
  { revalidate: 21600 },
);

export function thumb(url?: string | null): string | null {
  if (!url || typeof url !== 'string' || url.length < 10) return null;
  if (!/^https?:\/\//.test(url)) return null;
  if (imageUrlHasPlaceholderToken(url)) return null;
  return url;
}

function firstThumb(...urls: Array<string | null | undefined>): string | null {
  for (const url of urls) {
    const value = thumb(url);
    if (value) return value;
  }
  return null;
}

export function dedupeKey(it: { url?: string; id?: string }): string {
  return (it.url || it.id || '').replace(/[#?].*$/, '').replace(/\/$/, '');
}

export interface FeedViewData {
  stories: FeedStory[];
  headlines: HeadlineRef[];
  pulse: { tools: PulseItem[]; discussions: PulseItem[]; blogs: PulseItem[] };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  promoted: any[];
  monthlyReach: number;
  feedDate: string;
  feedError: boolean;
  /** The sponsor read failed (the page shows none rather than caching that). */
  promotedError: boolean;
}

/**
 * Map one daily doc's flat `trending` items (+ `trending_topics` grouping)
 * into FeedStory cards. Shared by today's feed and the older-stories API.
 *
 * Walk the ranked `trending` edition first so a #1 singleton (lab-blog model
 * launch, etc.) is not buried behind 48 coverage-sorted topic cards. Topic
 * grouping still wins when a ranked URL already belongs to a cluster.
 */
export function mapTrendingToStories(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trending: any[] | undefined,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trendingTopics: any[] | undefined,
): FeedStory[] {
  const domainOf = (url: string): string => {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
  };

  // Jev marks stories with no reader value (puzzle answers, executive moves,
  // opinion pieces) as jev_send_worthy === 0. They must not reach a lane, and
  // flat rows pointing at their URLs go with them.
  const usableTopics = filterSendWorthyTopics(trendingTopics || []);
  const rejectedUrls = rejectedStoryUrls(trendingTopics);

  const topicIndex = new Map<object, number>();
  usableTopics.forEach((topic, i) => topicIndex.set(topic, i));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const topicStory = (topic: any, i: number): FeedStory | null => {
    const articles = (topic?.articles || []).filter((a: { url?: string }) => a?.url);
    if (!topic?.title && articles.length === 0) return null;

    const ed = topic?.editor && typeof topic.editor === 'object' ? topic.editor : null;
    // Articles the editor found to be about another event (a Snap report under Figma's) go.
    const outliers = new Set<string>((ed?.outlier_urls || []).map((u: string) => canonicalUrlKey(u) || u));
    if (outliers.size) {
      const kept = articles.filter((a: { url: string }) => !outliers.has(canonicalUrlKey(a.url) || a.url));
      if (kept.length) articles.splice(0, articles.length, ...kept);
    }
    const first = articles[0] || {};
    // Newest dated article (an undated first one must not hide the rest), else
    // the topic's last update: the same age the email measures.
    const newest = articles.reduce(
      (best: { published_date?: string }, a: { published_date?: string }) =>
        (Date.parse(a?.published_date || '') > (Date.parse(best?.published_date || '') || 0) ? a : best),
      first,
    );
    const newestDate = newest?.published_date || first.published_date
      || (typeof topic.last_updated_at === 'string' ? topic.last_updated_at : '');
    const sources: string[] = [];
    for (const a of articles) {
      const d = domainOf(a.url);
      if (d && !sources.includes(d)) sources.push(d);
    }
    // Credit the outlet that reported it first (Axios's scoop, not the outlet the pipeline read).
    const originator = articles.reduce(
      (best: { published_date?: string }, a: { published_date?: string }) =>
        ((Date.parse(a?.published_date || '') || Infinity) < (Date.parse(best?.published_date || '') || Infinity) ? a : best),
      first,
    );
    let source = outletName(originator.source_name || originator.source, originator.url)
      || outletName(first.source_name || first.source, first.url) || sources[0] || '';
    if (!source) source = domainOf(first.url || '');

    const superseded = new Set<string>((ed?.superseded_urls || []).map((u: string) => canonicalUrlKey(u) || u));
    const coverage = articles.map((a: { title?: string; source_name?: string; source?: string; url: string; published_date?: string }) => ({
      earlier: superseded.has(canonicalUrlKey(a.url) || a.url) || undefined,
      // Some feeds append a CMS id to the title ("... in crypto 108511116").
      title: decodeHtmlEntities(a.title || '').replace(/\s+\d{7,}\s*$/, ''),
      source: outletName(a.source_name || a.source, a.url) || domainOf(a.url),
      url: a.url,
      time: timeAgo(a.published_date),
      at: a.published_date || undefined,
    }));

    let img = firstThumb(topic.thumbnail, first.thumbnail, first.og_image, first.image);
    if (!img) {
      for (const article of articles) {
        img = firstThumb(article.thumbnail, article.og_image, article.image);
        if (img) break;
      }
    }

    return {
      id: topic.id || topic.topic_key || `topic-${i}`,
      threadId: topic.thread_id || undefined,
      rank: i + 1,
      title: decodeHtmlEntities(ed?.headline || topic.title || first.title || ''),
      body: ed?.blurb || topic.summary || first.summary?.short_article?.body || first.description || '',
      img,
      source,
      sources,
      sourceNames: source ? [source] : [],
      coverage,
      time: timeAgo(newestDate),
      ts: Date.parse(newestDate) || 0,
      firstTs: finiteOrUndefined(Math.min(...articles.map((a: { published_date?: string }) => Date.parse(a?.published_date || '') || Infinity))),
      cat: canonicalLane(topic.interest_id || first.interest_id),
      url: first.url || '#',
      tags: Array.isArray(topic.tags) ? topic.tags.filter((t: unknown) => typeof t === 'string') : [],
      // Carried so the Home edition can drop stories Jev judged worthless.
      sendWorthy: typeof topic.jev_send_worthy === 'number' ? topic.jev_send_worthy : null,
      laneDetail: topic.lane_detail ? canonicalLane(topic.lane_detail) : undefined,
      ...editorFields(ed),
    };
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const itemStory = (it: any): FeedStory | null => {
    const url = String(it?.url || '');
    if (!url) return null;
    const sa = it.summary?.short_article || {};
    const ed = it?.editor && typeof it.editor === 'object' ? it.editor : null;
    let source = outletName(it.source_name || it.source, url);
    const domain = domainOf(url);
    if (!source) source = domain;
    return {
      id: it.id || url,
      rank: 0,
      // Our own headline, written as one pair with the body under it (the
      // body never restates it); the publisher's title stays in coverage.
      title: decodeHtmlEntities(ed?.headline || sa.headline || it.title || ''),
      body: ed?.blurb || sa.body || it.description || '',
      img: firstThumb(it.thumbnail, it.og_image, it.image),
      source,
      sources: domain ? [domain] : [],
      sourceNames: source ? [source] : [],
      coverage: [{ title: decodeHtmlEntities(it.title || ''), source, url, time: timeAgo(it.published_date), at: it.published_date || undefined }],
      time: timeAgo(it.published_date),
      ts: Date.parse(it?.published_date || '') || 0,
      cat: canonicalLane(it.interest_id),
      url,
      sendWorthy: typeof it.jev_send_worthy === 'number' ? it.jev_send_worthy : null,
      laneDetail: it.lane_detail ? canonicalLane(it.lane_detail) : undefined,
      ...editorFields(ed),
    };
  };

  const stories: FeedStory[] = [];
  const usableTrending = (trending || []).filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (item: any) =>
      !rejectedUrls.has(String(item?.url || '').trim()) && item?.jev_send_worthy !== 0,
  );
  for (const slot of slotsFromRankedItems(usableTrending, usableTopics, (url) => canonicalUrlKey(url) || url)) {
    const story = slot.kind === 'topic'
      ? topicStory(slot.topic, topicIndex.get(slot.topic) ?? stories.length)
      : itemStory(slot.item);
    if (story) stories.push(story);
  }

  return foldSameEventStories(stories);
}

/** The editor's judgement on a story (backend v3/lib/feed_editor.py), when it has one. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function editorFields(ed: any): Pick<FeedStory, 'importance' | 'event' | 'reactionTo' | 'release' | 'take' | 'detail'> {
  if (!ed) return {};
  return {
    detail: typeof ed.detail === 'string' && ed.detail.trim() ? ed.detail : undefined,
    importance: typeof ed.importance === 'number' ? ed.importance : undefined,
    event: typeof ed.event === 'string' && ed.event ? ed.event : undefined,
    reactionTo: typeof ed.reaction_to === 'string' && ed.reaction_to ? ed.reaction_to : undefined,
    release: typeof ed.release === 'boolean' ? ed.release : undefined,
    take: typeof ed.take === 'string' && ed.take ? ed.take : undefined,
  };
}

function coverageUrls(story: FeedStory): string[] {
  return [story.url, ...story.coverage.map((link) => link.url)].filter(Boolean);
}

function sameEventStory(a: FeedStory, b: FeedStory): boolean {
  if (a.threadId && b.threadId && a.threadId === b.threadId) return true;
  // The editor's event key: two write-ups of one election's data center votes are one story.
  if (a.event && b.event && a.event === b.event) return true;
  const aUrls = new Set(coverageUrls(a).map((url) => canonicalUrlKey(url)).filter(Boolean));
  for (const url of coverageUrls(b)) {
    const key = canonicalUrlKey(url);
    if (key && aUrls.has(key)) return true;
  }
  // Word-for-word the same headline is one story whatever its keys (two write-ups edited in
  // different runs, or yesterday's carried-over card, can carry different keys).
  if (isSameHeadline(a.title, b.title)) return true;
  // Two releases of one model line (Hy4 Flash's weights, then the flagship Hy4's) read as one story.
  if (a.release && b.release && a.event && b.event && isSameReleaseLine(a.event, b.event)) return true;
  // The editor read both and called them different events (AMD's earnings vs the data
  // center ballots): look-alike titles don't overrule that.
  if (a.event && b.event) return false;
  if (isSameStoryTitle(a.title, b.title)) return true;
  if (a.coverage.some((link) => link.title && isSameStoryTitle(link.title, b.title))) return true;
  if (b.coverage.some((link) => link.title && isSameStoryTitle(link.title, a.title))) return true;
  // Shown titles are our own headlines; the publishers' stay in coverage, and
  // two outlets running the same wire title are still one event.
  if (a.coverage.some((x) => x.title && b.coverage.some((y) => y.title && isSameStoryTitle(x.title, y.title)))) return true;
  return false;
}

function mergeStoryCoverage(target: FeedStory, extra: FeedStory): void {
  // The card's copy comes from the story the editor rated clearly higher (an API model
  // release over the consumer feature riding on it), else from the richer coverage.
  const gap = (extra.importance ?? 0) - (target.importance ?? 0);
  // Same rule as the email's merge: the broader write-up wins unless the other is rated more than 10 higher.
  const extraRicher = gap > 10 || (gap >= -10 && extra.coverage.length > target.coverage.length);
  if (extraRicher) {
    target.title = extra.title || target.title;
    target.body = extra.body || target.body;
    // The long version goes with the headline and blurb it was written for, never mixed.
    target.detail = extra.detail;
    target.source = extra.source || target.source;
    if (extra.img) target.img = extra.img;
    target.cat = extra.cat || target.cat;
    if (extra.tags?.length) target.tags = extra.tags;
    target.url = extra.url || target.url;
  } else if (!target.img && extra.img) {
    target.img = extra.img;
  }
  if (!target.body && extra.body) target.body = extra.body;
  // One event, one rating: the merged story keeps the higher importance and its editor copy.
  if ((extra.importance ?? 0) > (target.importance ?? 0)) {
    target.importance = extra.importance;
    if (extra.take) target.take = extra.take;
    if (typeof extra.release === 'boolean') target.release = extra.release;
  }
  target.event = target.event || extra.event;
  target.reactionTo = target.reactionTo || extra.reactionTo;

  const seen = new Set(target.coverage.map((link) => canonicalUrlKey(link.url)).filter(Boolean));
  for (const link of extra.coverage) {
    const key = canonicalUrlKey(link.url);
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    target.coverage.push(link);
  }
  for (const domain of extra.sources) {
    if (domain && !target.sources.includes(domain)) target.sources.push(domain);
  }
  for (const name of extra.sourceNames) {
    if (name && !target.sourceNames.includes(name)) target.sourceNames.push(name);
  }
  if (!target.threadId && extra.threadId) target.threadId = extra.threadId;
  if (extra.ts > target.ts) {
    target.ts = extra.ts;
    if (extra.time) target.time = extra.time;
  }
  const merged = new Set(target.mergedIds || []);
  merged.add(extra.id);
  for (const id of extra.mergedIds || []) merged.add(id);
  target.mergedIds = [...merged];
}

// Cited in a summary but never the card's credit (the link should open for everyone).
const PAYWALLED = new Set(['Bloomberg', 'The Wall Street Journal', 'WSJ', 'Financial Times', 'FT', 'The Information',
  'The New York Times', 'The Economist', "Barron's"]);

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Credit the outlet the summary cites ("in 404 Media's count", "Engadget reports") when it is
 * in the coverage and the credited one isn't cited, so the card's byline matches its text
 * (backend _credit_cited does the same for the email). */
export function creditCitedOutlet(story: FeedStory): FeedStory {
  const body = String(story.body || '');
  if (!body || (story.source && body.includes(story.source))) return story;
  for (const link of story.coverage) {
    const name = link.source;
    if (!name || name.length < 3 || name === story.source || PAYWALLED.has(name) || !link.url) continue;
    const n = escapeRegExp(name);
    const cited = new RegExp(
      `(?:according to|per|reported by) ${n}\\b|\\b${n}['\u2019]s (?:tally|count|reporting|report|analysis|data|estimate|review|provisional)|\\b${n} (?:reports|reported|says|said|found)\\b`,
    );
    if (cited.test(body)) return { ...story, source: name, url: link.url };
  }
  return story;
}

/** Fold same-event singletons and split clusters into one coverage card. */
export function foldSameEventStories(stories: FeedStory[]): FeedStory[] {
  let out: FeedStory[] = [];
  for (const story of stories) {
    const match = out.find((existing) => sameEventStory(existing, story));
    if (match) {
      mergeStoryCoverage(match, story);
      continue;
    }
    out.push({
      ...story,
      coverage: [...story.coverage],
      sources: [...story.sources],
      sourceNames: [...story.sourceNames],
      mergedIds: story.mergedIds ? [...story.mergedIds] : undefined,
    });
  }
  // A merge can change a card's headline and coverage (the richer write-up's wins), so two
  // cards that didn't match when they met can match afterwards: two "Jensen Huang is back
  // as Nvidia's CEO" cards on 2026-11-24. Fold again until nothing changes.
  for (let pass = 0; pass < 5; pass += 1) {
    const next: FeedStory[] = [];
    for (const story of out) {
      const match = next.find((existing) => sameEventStory(existing, story));
      if (match) mergeStoryCoverage(match, story);
      else next.push(story);
    }
    if (next.length === out.length) break;
    out = next;
  }
  return out.map((story, i) => ({ ...creditCitedOutlet(story), rank: i + 1 }));
}

/**
 * The homepage, /feed and /story/[id] are cached pages, so a failed feed or sponsor read must not
 * become the copy every reader gets. Throwing during a background rebuild
 * keeps the last good page; the next rebuild tries again. The build itself
 * (and local dev) still renders the retry state, so a Firestore blip can't
 * fail a deploy.
 */
export function keepLastGoodPage(data: Pick<FeedViewData, 'feedError' | 'promotedError'>): void {
  if (!data.feedError && !data.promotedError) return;
  if (process.env.NODE_ENV !== 'production' || process.env.NEXT_PHASE === 'phase-production-build') return;
  throw new Error('[feed-view] feed or sponsor read failed; keeping the last cached page');
}

// The day's stories as /feed lists them: today's ranked doc plus the last
// day's carry-over. No "12m ago" labels in the cached page: they go stale in
// the cache and would make every rebuild a changed page (an ISR write). The
// browser formats them from ts / at (agoLabel).
function feedStories(feedResult: { data: Doc; previous?: Doc } | null): FeedStory[] {
  const data = feedResult?.data || {};
  return withRecentCarryOver(
    mapTrendingToStories(data.trending, data.trending_topics),
    feedResult?.previous ? mapTrendingToStories(feedResult.previous.trending, feedResult.previous.trending_topics) : [],
  ).map((story) => ({ ...story, time: '', coverage: story.coverage.map((c) => ({ ...c, time: '' })) }));
}

/**
 * The homepage's edition preview: the same cached feed and sponsor reads as
 * /feed, without the reach count or Pulse. Preserve the last good edition on ISR errors.
 */
export async function loadLandingShowcaseData(): Promise<{ stories: FeedStory[]; feedDate: string; promoted: Array<{ id: string; title: string; url: string; sub: string }> }> {
  const [feedResult, promoted] = await Promise.all([
    getCachedFeed().catch(() => null),
    getPromotedTools().catch(() => null),
  ]);
  keepLastGoodPage({ feedError: !feedResult, promotedError: promoted === null });
  return { stories: feedStories(feedResult), feedDate: feedResult?.date || '', promoted: promoted ?? [] };
}

export async function loadFeedViewData(): Promise<FeedViewData> {
  const [feedResult, promotedResult, monthlyReach] = await Promise.all([
    getCachedFeed().catch(() => null),
    getPromotedTools().catch(() => null),
    getMonthlyReach().catch(() => 0),
  ]);
  const promoted = promotedResult ?? [];
  const feedDate = feedResult?.date || '';
  const data = feedResult?.data || {};
  const pulse = data.daily_pulse_roles?.developer || { tools: [], discussions: [], blogs: [] };
  const stories = feedStories(feedResult);
  const headlines = parseHeadlines(data.headlines);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const toPulse = (arr: any[]): PulseItem[] =>
    (arr || []).map((t) => ({
      id: t.id,
      title: t.title || '',
      sum: t.summary?.short_article?.body || '',
      sub: t.summary?.body || '',
      source: t.source || t.source_name || '',
      signal: t.signal || '',
      url: t.url || '#',
      img: firstThumb(t.thumbnail, t.og_image, t.image),
      read: t.reading_time_minutes || null,
    }));

  return {
    stories,
    headlines,
    pulse: {
      tools: toPulse(pulse.tools),
      discussions: toPulse(pulse.discussions),
      blogs: toPulse(pulse.blogs),
    },
    promoted,
    monthlyReach,
    feedDate,
    feedError: !feedResult,
    promotedError: promotedResult === null,
  };
}

// A reader's "today" is the last day, not the UTC date: right after midnight the
// new doc holds only a few hours, so yesterday's stories from the last
// CARRY_OVER_HOURS stay in the running (merged into today's when the same event).
const CARRY_OVER_HOURS = 24;

export function withRecentCarryOver(today: FeedStory[], yesterday: FeedStory[], now: number = Date.now()): FeedStory[] {
  const cutoff = now - CARRY_OVER_HOURS * 3600 * 1000;
  const carried = yesterday.filter((story) => (story.ts || 0) >= cutoff);
  if (!carried.length) return today;
  return foldSameEventStories([...today, ...carried]);
}

/** Walk recent daily archive docs for a shared story that left today's feed. */
export async function findStoryInArchive(id: string, maxDays = 10): Promise<FeedStory | null> {
  try {
    const { adminFirestore } = await import('@/lib/firebase-admin');
    if (!adminFirestore) return null;
    const snap = await adminFirestore
      .collection('v3_user_feeds').doc('_global').collection('daily')
      .orderBy('__name__', 'desc')
      .limit(maxDays + 1)
      .get();
    for (const doc of snap.docs) {
      const data = doc.data() || {};
      const story = findSharedStory(mapTrendingToStories(data.trending, data.trending_topics), id);
      if (story) return story;
    }
  } catch (error) {
    console.error('[feed-view] archive story lookup failed:', error);
  }
  return null;
}

/** Find one story by shared id (exact id, then URL-key fallback like StoryShare). */
export function findSharedStory(stories: FeedStory[], id: string): FeedStory | null {
  const direct = stories.find((s) => s.id === id || (s.mergedIds || []).includes(id));
  if (direct) return direct;
  const want = id.replace(/[#?].*$/, '').replace(/\/$/, '');
  if (!want) return null;
  return stories.find((s) => {
    if (s.id === id) return true;
    const key = dedupeKey({ url: s.url, id: s.id });
    if (key !== '' && (key === want || key === id)) return true;
    // Topic cards bundle several articles; a shared link to any of them
    // should open the merged card.
    return s.coverage.some((c) => {
      const ck = dedupeKey({ url: c.url, id: '' });
      return ck !== '' && (ck === want || ck === id);
    });
  }) || null;
}

function finiteOrUndefined(n: number): number | undefined {
  return Number.isFinite(n) && n > 0 ? n : undefined;
}
