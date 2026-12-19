import type { Metadata } from "next";
import { useCasesContent } from "./content";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
import { GuideBrowse, GuideEnd, GuideGroup, GuideHero, GuideShell } from "@/components/guide-pages/GuidePage";

export const metadata: Metadata = {
  title: "Trace for Every Role in Tech | Use Cases | Trace",
  description:
    "From founders to developers to investors — see how each role uses Trace to stay current without the noise.",
  alternates: { canonical: "https://www.yourtrace.online/use-cases" },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "Trace for Every Role in Tech | Use Cases | Trace",
    description:
      "See how founders, developers, PMs, and more use Trace to stay current without the noise.",
    url: "https://www.yourtrace.online/use-cases",
    siteName: "Trace",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trace for Every Role in Tech | Use Cases | Trace",
    description:
      "See how each role uses Trace to stay current without the noise.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function UseCasesHubPage() {
  return (
    <GuideShell>
      <GuideHero
        label="Use cases"
        title={<>Trace for every <em>role</em> in tech</>}
        lede={<>Whether you&apos;re a founder, developer, PM or investor, see what a day with Trace looks like: why it matters for the role, the routine and the features that help.</>}
      />

      <div className="gp-wrap" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
        <GuideGroup
          id="use-cases-list"
          title="Pick your role"
          text="A short routine for each, built around one daily brief."
          items={useCasesContent.map((item) => ({
            href: `/use-cases/${item.slug}`,
            title: item.title,
            text: item.shortDescription,
          }))}
          go="See how"
          columns={3}
        />
      </div>

      <GuideEnd
        title={<>See how Trace fits <em>your day</em></>}
        text={<>One brief, under 10 minutes, with the topics you care about first.</>}
        actions={[
          { href: "/feed", label: "Open today\u2019s brief", primary: true },
          { href: "/brief#subscribe", label: "Get the daily email" },
        ]}
      />

      <GuideBrowse current="use-cases" />
    </GuideShell>
  );
}
