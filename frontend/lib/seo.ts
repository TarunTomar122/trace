/**
 * Shared SEO utilities for structured data, canonical URLs, and metadata.
 * Keep all SEO helpers in one place so they're easy to audit and update.
 */

// ─── Base URL ────────────────────────────────────────────────────────────────
export const SITE_BASE_URL = 'https://www.yourtrace.online';
export const SITE_NAME = 'Trace';
export const SITE_DESCRIPTION =
  'Aggregated tech news, build logs, architecture, open source, design, and product thinking for builders.';
export const SITE_LOGO_URL = `${SITE_BASE_URL}/trace.png`;
// Share images. Bump ?v= when the card changes (scripts/og-home-card.mjs) so X and others fetch it again.
export const OG_IMAGE_URL = `${SITE_BASE_URL}/opengraph-image?v=morning-2026-12`;
export const DEFAULT_OG_IMAGE = {
  url: OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: "Trace: your morning in tech",
};
export const DEFAULT_OPEN_GRAPH = {
  siteName: SITE_NAME,
  locale: 'en_US',
  images: [DEFAULT_OG_IMAGE],
};
export const DEFAULT_TWITTER_IMAGE = `${SITE_BASE_URL}/twitter-image?v=morning-2026-12`;
const TITLE_SUFFIX = ` | ${SITE_NAME}`;

// ─── Types ───────────────────────────────────────────────────────────────────

export interface BlogPostStructuredData {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  authorUrl?: string;
  imageUrl?: string;
  publisherName?: string;
  publisherLogoUrl?: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// ─── Structured Data Generators ──────────────────────────────────────────────

/**
 * Generates JSON-LD BlogPosting structured data for blog and article pages.
 */
export function generateBlogPostingSchema(data: BlogPostStructuredData): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.headline,
    description: data.description,
    url: data.url,
    datePublished: data.datePublished,
    dateModified: data.dateModified || data.datePublished,
    author: {
      '@type': 'Person',
      name: data.authorName || 'Tarun Tomar',
      // The about page says who writes the guides and how they're checked; X stays as sameAs.
      url: data.authorUrl || 'https://www.yourtrace.online/about',
      sameAs: ['https://x.com/tarat_211'],
    },
    publisher: {
      '@type': 'Organization',
      name: data.publisherName || SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: data.publisherLogoUrl || SITE_LOGO_URL,
      },
    },
    ...(data.imageUrl
      ? {
          image: {
            '@type': 'ImageObject',
            url: data.imageUrl,
          },
        }
      : {}),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': data.url,
    },
    isAccessibleForFree: true,
    inLanguage: 'en-US',
  };
}

/**
 * Generates JSON-LD BreadcrumbList structured data.
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generates JSON-LD FAQPage structured data.
 */
export function generateFAQSchema(faqs: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generates JSON-LD CollectionPage / Blog listing schema.
 */
export function generateCollectionPageSchema(
  name: string,
  description: string,
  url: string,
  itemUrls: string[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    hasPart: itemUrls.map((itemUrl) => ({
      '@type': 'BlogPosting',
      url: itemUrl,
    })),
  };
}

// ─── Metadata Helpers ────────────────────────────────────────────────────────

/**
 * Canonical URL for a given path.
 */
export function canonicalUrl(path: string): string {
  return `${SITE_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Keep dynamic page titles within the common 60-character search-result limit.
 */
export function metadataTitle(title: string, maxLength = 60): string {
  const normalized = title.replace(/\s+/g, ' ').trim();
  const available = maxLength - TITLE_SUFFIX.length;
  if (normalized.length <= available) return `${normalized}${TITLE_SUFFIX}`;

  const clipped = normalized.slice(0, Math.max(1, available - 1));
  const wordBoundary = clipped.lastIndexOf(' ');
  const shortened = wordBoundary >= Math.floor(available * 0.6)
    ? clipped.slice(0, wordBoundary)
    : clipped;
  return `${shortened.trimEnd()}…${TITLE_SUFFIX}`;
}

/**
 * Standard OpenGraph article tags.
 */
export function openGraphArticle(
  title: string,
  description: string,
  url: string,
  publishedTime: string,
  modifiedTime?: string,
) {
  return {
    type: 'article' as const,
    title,
    description,
    url,
    ...DEFAULT_OPEN_GRAPH,
    publishedTime,
    modifiedTime: modifiedTime || publishedTime,
    authors: ['https://x.com/tarat_211'],
  };
}

/**
 * Standard Twitter Card metadata (summary_large_image).
 */
export function twitterCard(title: string, description: string) {
  return {
    card: 'summary_large_image' as const,
    title,
    description,
    images: [DEFAULT_TWITTER_IMAGE],
    creator: '@tarat_211',
  };
}

/**
 * Generates a complete metadata-description for a blog post from front-matter style data.
 */
export function buildBlogPostMetadata(args: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  keywords?: string[];
}): {
  title: string;
  description: string;
  keywords: string[];
  alternates: { canonical: string };
  openGraph: Record<string, unknown>;
  twitter: Record<string, unknown>;
} {
  const url = canonicalUrl(args.path);
  return {
    title: args.title,
    description: args.description,
    keywords: args.keywords || [],
    alternates: { canonical: url },
    openGraph: openGraphArticle(args.title, args.description, url, args.datePublished, args.dateModified),
    twitter: twitterCard(args.title, args.description),
  };
}
