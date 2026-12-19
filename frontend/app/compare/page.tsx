import type { Metadata } from "next";
import Link from "next/link";
import { comparePages } from "./content";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
import {
  GuideBrowse,
  GuideEnd,
  GuideGroup,
  GuideHero,
  GuideShell,
  type GuideEntry,
} from "@/components/guide-pages/GuidePage";

export const metadata: Metadata = {
  title: "News Reader Alternatives And Comparison Guides | Trace",
  description:
    "Compare Trace against RSS readers and traditional news apps. Find the right setup if you want less noise and faster context.",
  alternates: {
    canonical: "https://www.yourtrace.online/compare",
  },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "News Reader Alternatives And Comparison Guides | Trace",
    description:
      "Comparison pages for people who want less noise, faster context, and a better way to follow tech news.",
    url: "https://www.yourtrace.online/compare",
    siteName: "Trace",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "News Reader Alternatives And Comparison Guides | Trace",
    description:
      "Comparison pages for people who want less noise and faster context.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

// Roundups of alternatives live on the blog; these are the ones people search for.
const ALTERNATIVES = [
  { label: "Feedly alternatives", href: "/blog/feedly-alternatives" },
  { label: "Flipboard alternatives", href: "/blog/flipboard-alternatives" },
  { label: "Google News alternatives", href: "/blog/google-news-alternatives" },
  { label: "Inoreader alternatives", href: "/blog/inoreader-alternatives" },
  { label: "Techmeme alternatives", href: "/blog/techmeme-alternatives" },
  { label: "daily.dev alternatives", href: "/blog/daily-dev-alternatives" },
  { label: "TLDR and The Rundown AI alternatives", href: "/blog/tldr-newsletter-alternatives" },
  { label: "Ground News alternatives", href: "/blog/ground-news-alternatives-for-tech" },
];

const toEntry = (page: (typeof comparePages)[number]): GuideEntry => ({
  href: `/compare/${page.slug}`,
  title: page.comparisonTitle,
  text: page.description,
});

// Head-to-heads with one named app or habit, then the broader "what should I use" pages.
const HEAD_TO_HEAD = comparePages.filter((page) => page.slug.startsWith("trace-vs-")).map(toEntry);
const BY_NEED = comparePages.filter((page) => !page.slug.startsWith("trace-vs-")).map(toEntry);

export default function CompareHubPage() {
  return (
    <GuideShell hasJoin>
      <GuideHero
        label="Comparison guides"
        title={<>Better ways to follow <em>tech news</em></>}
        lede="For people comparing Trace with RSS readers, news apps, read-later tools and other ways of keeping up. Each guide puts the two side by side and says who each one suits."
      >
        <div className="gp-hero-links">
          <a href="#head-to-head" className="gp-link">Trace vs another app</a>
          <a href="#by-need" className="gp-link">By what you need</a>
          <a href="#leaving" className="gp-link">Leaving a specific app?</a>
        </div>
      </GuideHero>

      <div className="gp-wrap" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
        <GuideGroup
          id="head-to-head"
          title="Trace vs another app"
          text="One tool or habit at a time, compared row by row."
          items={HEAD_TO_HEAD}
          go="Read the comparison"
          columns={3}
        />
        <GuideGroup
          id="by-need"
          title="By what you need"
          text="Start from the job: an RSS replacement, AI news, a Hacker News digest."
          items={BY_NEED}
          go="Read the guide"
          columns={3}
        />
      </div>

      <section className="gp-wash" id="leaving" aria-labelledby="leaving-title">
        <div className="gp-wrap gp-block gp-shelf">
          <div>
            <span className="gp-label gp-mark">On the blog</span>
            <h2 id="leaving-title">Leaving a specific app?</h2>
            <p>
              Roundups of the best alternatives, Trace included. There are also a few{" "}
              <Link href="/tools" className="gp-link">free tools</Link> for reading smarter.
            </p>
          </div>
          <ul>
            {ALTERNATIVES.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GuideEnd
        title={<>Get Trace Daily in your inbox <em>every morning</em></>}
        text="We read over 100 sources and send the day's most important tech and AI stories in one short email."
        source="compare"
      />

      <GuideBrowse current="compare" />
    </GuideShell>
  );
}
