import type { Metadata } from "next";
import { newslettersContent } from "./content";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
import { GuideBrowse, GuideEnd, GuideGroup, GuideHero, GuideShell } from "@/components/guide-pages/GuidePage";

export const metadata: Metadata = {
  title: "Tech Newsletter Reviews & Comparisons | Trace",
  description:
    "Notes on popular tech newsletters: what each covers, how often it arrives, and its pros and cons, so you can decide if it fits your inbox.",
  alternates: { canonical: "https://www.yourtrace.online/newsletters" },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "Tech Newsletter Reviews & Comparisons | Trace",
    description:
      "Notes on popular tech newsletters: what each covers, how often it arrives, and its pros and cons.",
    url: "https://www.yourtrace.online/newsletters",
    siteName: "Trace",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Newsletter Reviews & Comparisons | Trace",
    description:
      "Notes on popular tech newsletters: coverage, frequency, pros and cons.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const byFrequency = (frequency: string) =>
  newslettersContent
    .filter((item) => item.frequency === frequency)
    .map((item) => ({
      href: `/newsletters/${item.slug}`,
      title: item.name,
      text: item.description,
      tag: item.frequency,
      meta: item.topics.join(", "),
    }));

// Daily first, then weekly; anything else (should the content add it) last.
const FREQUENCIES = [...new Set(["Daily", "Weekly", ...newslettersContent.map((item) => item.frequency)])].filter(
  (frequency) => newslettersContent.some((item) => item.frequency === frequency),
);

export default function NewslettersHubPage() {
  return (
    <GuideShell hasJoin>
      <GuideHero
        label="Newsletter reviews"
        title={<>Tech newsletters, with <em>pros and cons</em></>}
        lede="What each popular tech newsletter covers, how often it arrives, and its pros and cons, so you can decide whether it fits your inbox."
      >
        <div className="gp-hero-links">
          {FREQUENCIES.map((frequency) => (
            <a key={frequency} href={`#${frequency.toLowerCase()}`} className="gp-link">{frequency} newsletters</a>
          ))}
        </div>
      </GuideHero>

      <div className="gp-wrap" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
        {FREQUENCIES.map((frequency) => (
          <GuideGroup
            key={frequency}
            id={frequency.toLowerCase()}
            title={`${frequency} newsletters`}
            items={byFrequency(frequency)}
            go="Read the review"
            columns={3}
          />
        ))}
      </div>

      <GuideEnd
        title={<>Get Trace Daily in your inbox <em>every morning</em></>}
        text="Trace is a free daily brief of tech and AI news from 100+ sources. Coverage of the same event becomes one story, with links to each original report."
        source="newsletters"
      />

      <GuideBrowse current="newsletters" />
    </GuideShell>
  );
}
