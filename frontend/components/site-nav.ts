import { BUY_ME_A_COFFEE_URL, GITHUB_REPO_URL } from '@/lib/site-links';

/**
 * One list of destinations for the public site's header and footer, so the
 * landing, guides, briefs and legal pages all point at the same places.
 */

export type SiteNavLink = { label: string; href: string };

/** Header links, in reading order. Every one is a real page, never a scroll anchor. */
export const PRIMARY_LINKS: readonly SiteNavLink[] = [
  { label: 'Trace Daily', href: '/brief' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Agents', href: '/agents' },
  { label: 'Guides', href: '/blog' },
  { label: 'Compare', href: '/compare' },
  { label: 'Newsletters', href: '/newsletters' },
];

/** Phones also get the page that only the footer carries on desktop. */
export const MOBILE_LINKS: readonly SiteNavLink[] = [...PRIMARY_LINKS, { label: 'Resources', href: '/resources' }];

/** The header's "Open feed" button. utm_medium=header keeps the old reports comparable. */
export const FEED_HREF = '/feed?utm_source=site&utm_medium=header';

const ANDROID_HREF =
  '/api/affiliate/outbound?target=android_app&next=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Donline.yourtrace.app';
const CHROME_HREF =
  'https://chromewebstore.google.com/detail/trace-ai-tech-news-in-eve/cblkklekbejbbpcaihfogdmaoofmikbk?utm_source=yourtrace&utm_medium=footer';

/**
 * `external` opens a new tab. `document` is a same-site URL that must be a
 * full page load (the feed app, the RSS file, the affiliate redirect).
 */
export type FooterLink = SiteNavLink & { external?: boolean; document?: boolean };

/** Footer columns. `medium` tags the sister-product links (utm_medium), "footer" by default. */
export function footerColumns(medium = 'footer'): { heading: string; links: FooterLink[] }[] {
  const utm = `utm_source=trace&utm_medium=${encodeURIComponent(medium)}`;
  return [
    {
      heading: 'Read',
      links: [
        { label: 'Trace Daily', href: '/brief' },
        { label: 'Feed', href: '/feed', document: true },
        { label: 'Top articles', href: '/feed?tab=conversations', document: true },
        { label: 'How it works', href: '/how-it-works' },
        { label: 'RSS', href: '/rss.xml', document: true },
      ],
    },
    {
      heading: 'Learn',
      links: [
        { label: 'Guides', href: '/blog' },
        { label: 'Resources', href: '/resources' },
        { label: 'Compare', href: '/compare' },
        { label: 'Newsletter reviews', href: '/newsletters' },
      ],
    },
    {
      heading: 'Get Trace',
      links: [
        { label: 'Android app', href: ANDROID_HREF, document: true },
        { label: 'Chrome new tab', href: CHROME_HREF, external: true },
        { label: 'AI agents', href: '/agents' },
        { label: 'StocksBrew', href: `https://stocksbrew.online/?${utm}`, external: true },
        { label: 'Promptcut', href: `https://promptcut.pro/?${utm}`, external: true },
      ],
    },
    {
      heading: 'Trace',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Sponsor Trace', href: '/feed?sponsor=open', document: true },
        ...(GITHUB_REPO_URL ? [{ label: 'Open source', href: GITHUB_REPO_URL, external: true }] : []),
        { label: 'Buy me a coffee', href: BUY_ME_A_COFFEE_URL, external: true },
        { label: 'Privacy', href: '/privacy-policy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
  ];
}

/** True when `pathname` is `href`'s page or one below it (`/blog/x` under Guides). */
export function isCurrentSection(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  const path = href.split(/[?#]/)[0];
  return pathname === path || pathname.startsWith(`${path}/`);
}
