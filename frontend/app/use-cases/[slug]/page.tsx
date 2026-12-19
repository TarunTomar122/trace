import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCasesContent } from "../content";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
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
  return useCasesContent.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = useCasesContent.find((p) => p.slug === slug);
  if (!page) return {};
  const url = `https://www.yourtrace.online/use-cases/${slug}`;
  return {
    title: `${page.title} | Trace Use Cases`,
    description: page.shortDescription,
    robots: NOINDEX_ROBOTS,
    alternates: { canonical: url },
    openGraph: {
      ...DEFAULT_OPEN_GRAPH,
      title: `${page.title} | Trace Use Cases`,
      description: page.shortDescription,
      url,
      siteName: "Trace",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Trace Use Cases`,
      description: page.shortDescription,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

export default async function UseCaseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = useCasesContent.find((p) => p.slug === slug);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.shortDescription,
    url: `https://www.yourtrace.online/use-cases/${slug}`,
    mainEntityOfPage: `https://www.yourtrace.online/use-cases/${slug}`,
    isPartOf: {
      "@type": "CollectionPage",
      name: "Trace for Every Role in Tech",
      url: "https://www.yourtrace.online/use-cases",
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

  const related = nextInOrder(useCasesContent, page.slug);

  return (
    <GuideShell detail jsonLd={[jsonLd]}>
      <article>
        <GuideHero
          crumbs={[{ label: "Use cases", href: "/use-cases" }]}
          label="Use case"
          title={page.title}
          lede={page.shortDescription}
        />

        <div className="gp-wrap gp-prose" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
          <GuideRow id="why-title" title="Why it matters">
            <p>{page.whyItMatters}</p>
          </GuideRow>
          <GuideRow id="routine-title" title={<>The daily <em>routine</em></>}>
            <p>{page.dailyRoutine}</p>
          </GuideRow>
          <GuideRow id="features-title" title="Key features">
            <ul className="gp-ticks">
              {page.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </GuideRow>
          <GuideRow id="changes-title" title="What changes day to day">
            <p>
              Instead of checking the same publications and newsletters separately,
              you start with one ordered brief. Related coverage stays grouped, source links
              remain available, and the topics you pick move to the front.
            </p>
          </GuideRow>
        </div>

        <section className="gp-wash" aria-label="Get started">
          <GuideEnd
            title={
              page.title.startsWith("Trace for")
                ? page.title.replace("Trace ", "") + "? Try Trace"
                : "Try Trace"
            }
            text="See how Trace fits your workflow. One brief, under 10 minutes, personalized to the topics you care about."
            actions={[
              { href: "/feed", label: "Get started", primary: true },
              { href: "/brief#subscribe", label: "Get the daily email" },
            ]}
          />
        </section>

        <section className="gp-wrap gp-block" aria-label="More use cases">
          <GuideGroup
            id="related-title"
            title="More use cases"
            items={related.map((item) => ({
              href: `/use-cases/${item.slug}`,
              title: item.title,
              text: item.shortDescription,
            }))}
            go="See how"
            columns={3}
          />
          <div className="gp-hero-links">
            <Link href="/use-cases" className="gp-link">All use cases</Link>
            <Link href="/compare" className="gp-link">Compare tools</Link>
            <Link href="/blog" className="gp-link">Read the blog</Link>
            {slug === "for-founders" && (
              <Link href="/blog/stay-on-top-of-ai-news-without-twitter" className="gp-link">
                AI news without Twitter
              </Link>
            )}
            <a href="/feed" className="gp-link">Get started</a>
          </div>
        </section>
      </article>

      <GuideBrowse current="use-cases" />
    </GuideShell>
  );
}
