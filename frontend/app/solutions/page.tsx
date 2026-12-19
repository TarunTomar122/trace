import type { Metadata } from "next";
import { solutionsContent } from "./content";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
import { GuideBrowse, GuideEnd, GuideGroup, GuideHero, GuideShell } from "@/components/guide-pages/GuidePage";

export const metadata: Metadata = {
  title: "Solutions for Every Tech Reading Workflow | Trace",
  description:
    "From information overload to morning briefing workflows — explore how Trace solves the biggest tech reading problems.",
  alternates: { canonical: "https://www.yourtrace.online/solutions" },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "Solutions for Every Tech Reading Workflow | Trace",
    description:
      "Explore how Trace solves the biggest tech reading problems — from information overload to daily briefing workflows.",
    url: "https://www.yourtrace.online/solutions",
    siteName: "Trace",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions for Every Tech Reading Workflow | Trace",
    description:
      "Explore how Trace solves the biggest tech reading problems.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function SolutionsHubPage() {
  return (
    <GuideShell>
      <GuideHero
        label="Solutions"
        title={<>Fix the way you read <em>tech news</em></>}
        lede={<>Every tech professional has a different reading problem. Each page below maps a common one to how Trace replaces the habit with a clean daily brief.</>}
      />

      <div className="gp-wrap" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
        <GuideGroup
          id="solutions-list"
          title="Pick a problem"
          text="Each one comes with who feels it and how a daily brief helps."
          items={solutionsContent.map((item) => ({
            href: `/solutions/${item.slug}`,
            title: item.title,
            text: item.shortDescription,
          }))}
          go="See how"
          columns={3}
        />
      </div>

      <GuideEnd
        title={<>One brief, and you&apos;re <em>caught up</em></>}
        text={<>Open today&apos;s brief and see how Trace cuts through the noise, or get it by email every morning.</>}
        actions={[
          { href: "/feed", label: "Open today\u2019s brief", primary: true },
          { href: "/brief#subscribe", label: "Get the daily email" },
        ]}
      />

      <GuideBrowse current="solutions" />
    </GuideShell>
  );
}
