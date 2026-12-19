import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { solutionsContent } from "../content";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE, metadataTitle } from "@/lib/seo";
import { NOINDEX_ROBOTS } from "@/lib/indexing";
import {
  GuideBrowse,
  GuideEnd,
  GuideGroup,
  GuideHero,
  GuideRow,
  GuideShell,
  nextInOrder,
} from "@/components/guide-pages/GuidePage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutionsContent.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = solutionsContent.find((p) => p.slug === slug);
  if (!page) return {};
  const url = `https://www.yourtrace.online/solutions/${slug}`;
  return {
    title: metadataTitle(page.title),
    description: page.shortDescription,
    robots: NOINDEX_ROBOTS,
    alternates: { canonical: url },
    openGraph: {
      ...DEFAULT_OPEN_GRAPH,
      title: `${page.title} | Trace Solutions`,
      description: page.shortDescription,
      url,
      siteName: "Trace",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Trace Solutions`,
      description: page.shortDescription,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = solutionsContent.find((p) => p.slug === slug);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.shortDescription,
    url: `https://www.yourtrace.online/solutions/${slug}`,
    mainEntityOfPage: `https://www.yourtrace.online/solutions/${slug}`,
    isPartOf: {
      "@type": "CollectionPage",
      name: "Solutions for Every Tech Reading Workflow",
      url: "https://www.yourtrace.online/solutions",
    },
    publisher: {
      "@type": "Organization",
      name: "Trace",
      logo: {
        "@type": "ImageObject",
        url: "https://www.yourtrace.online/trace.png",
      },
    },
  };

  const goal = page.title[0].toLowerCase() + page.title.slice(1);
  const related = nextInOrder(solutionsContent, page.slug);

  return (
    <GuideShell detail jsonLd={[jsonLd]}>
      <article>
        <GuideHero
          crumbs={[{ label: "Solutions", href: "/solutions" }]}
          label="Solution"
          title={page.title}
          lede={page.shortDescription}
        />

        <div className="gp-wrap gp-prose" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
          <GuideRow id="problem-title" title="The problem">
            <p>{page.painPoint}</p>
          </GuideRow>
          <GuideRow id="who-title" title="Who feels this">
            <p>{page.whoItsFor}</p>
          </GuideRow>
          <GuideRow id="help-title" title={<>How Trace <em>helps</em></>}>
            <p>{page.howTraceHelps}</p>
          </GuideRow>
        </div>

        <section className="gp-wash" aria-label="Get started">
          <GuideEnd
            title={`Ready to ${goal}?`}
            text={<>Open today&apos;s brief and see how Trace cuts through the noise. One brief, under 10 minutes, and you&apos;re caught up.</>}
            actions={[
              { href: "/feed", label: "Open today\u2019s brief", primary: true },
              { href: "/brief#subscribe", label: "Get the daily email" },
            ]}
          />
        </section>

        <section className="gp-wrap gp-block" aria-label="More solutions">
          <GuideGroup
            id="related-title"
            title="More solutions"
            items={related.map((item) => ({
              href: `/solutions/${item.slug}`,
              title: item.title,
              text: item.shortDescription,
            }))}
            go="See how"
            columns={3}
          />
          <div className="gp-hero-links">
            <Link href="/solutions" className="gp-link">All solutions</Link>
            <Link href="/compare" className="gp-link">Compare tools</Link>
            <Link href="/blog" className="gp-link">Read the blog</Link>
            <a href="/feed" className="gp-link">Get started</a>
          </div>
        </section>
      </article>

      <GuideBrowse current="solutions" />
    </GuideShell>
  );
}
