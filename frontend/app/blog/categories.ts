/** The blog's topic archives (/blog/category/<key>), in nav order. */
export const BLOG_CATEGORIES = [
  {
    key: "comparisons",
    label: "Tools & Comparisons",
    description: "Side-by-side comparisons of tech news tools, RSS readers, AI digests, and productivity apps. Pros, cons and pricing to help you choose.",
  },
  {
    key: "guides",
    label: "Guides",
    description: "Practical guides for staying informed, beating information overload, and building a tech news routine that works for you.",
  },
  {
    key: "ai-tools",
    label: "AI & Tech",
    description: "AI-powered news tools, agent access to the news, and how to use AI to keep up without reading everything.",
  },
  {
    key: "research",
    label: "Research",
    description: "Evidence-based analysis of information overload, attention economics, and calm technology, grounded in academic research.",
  },
] as const;

export type BlogCategoryKey = (typeof BLOG_CATEGORIES)[number]["key"];

export function blogCategory(key: string) {
  return BLOG_CATEGORIES.find((category) => category.key === key);
}

/** One row in a guide list: the fields every post (content.ts and standalone-content.ts) has. */
export type BlogListPost = {
  slug: string;
  title: string;
  tag: string;
  category: string;
  excerpt: string;
  readTime: string;
  date: string;
  updated?: string;
  image: string;
};

/** "December 4, 2026" -> "2026-12-04" for <time dateTime>, read as UTC (see app/blog/[slug]). */
export function isoDay(value: string): string | undefined {
  const parsed = new Date(/^\d{4}-/.test(value) ? value : `${value} UTC`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}
