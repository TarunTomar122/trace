import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { comparePages, getComparePage } from "../content";
import {
  DEFAULT_OPEN_GRAPH,
  DEFAULT_TWITTER_IMAGE,
  generateBreadcrumbSchema,
  generateFAQSchema,
  SITE_BASE_URL,
} from "@/lib/seo";
import { INDEXED_COMPARE_SLUGS, NOINDEX_ROBOTS } from "@/lib/indexing";
import {
  GuideBrowse,
  GuideEnd,
  GuideFaq,
  GuideGroup,
  GuideHero,
  GuideNote,
  GuideRow,
  GuideShell,
  nextInOrder,
  type GuideEntry,
} from "@/components/guide-pages/GuidePage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return comparePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePage(slug);

  if (!page) {
    return {
      title: "Comparison Not Found | Trace",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical = `https://www.yourtrace.online/compare/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    ...(INDEXED_COMPARE_SLUGS.has(page.slug) ? {} : { robots: NOINDEX_ROBOTS }),
    alternates: {
      canonical,
    },
    openGraph: {
      ...DEFAULT_OPEN_GRAPH,
      title: page.title,
      description: page.description,
      url: canonical,
      type: "article",
      siteName: "Trace",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

export default async function CompareDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getComparePage(slug);

  if (!page) {
    notFound();
  }

  const canonical = `https://www.yourtrace.online/compare/${page.slug}`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Trace", url: SITE_BASE_URL },
    { name: "Comparisons", url: `${SITE_BASE_URL}/compare` },
    { name: page.heroTitle, url: canonical },
  ]);
  const faqSchema = generateFAQSchema(page.faq);
  // Closest comparisons first; without a list, the next pages in order (so
  // every page doesn't link the same first four).
  const relatedPages = (
    page.related?.length
      ? page.related.map(getComparePage).filter((candidate) => candidate !== undefined)
      : nextInOrder(comparePages, page.slug)
  )
    .filter((candidate) => candidate.slug !== page.slug)
    .slice(0, 3);
  const relatedEntries: GuideEntry[] = [
    ...(page.relatedRoundup
      ? [{ href: page.relatedRoundup.href, title: page.relatedRoundup.label, tag: "On the blog", meta: "Roundup" }]
      : []),
    ...relatedPages.map((related) => ({
      href: `/compare/${related.slug}`,
      title: related.comparisonTitle,
      text: related.description,
    })),
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.description,
    url: canonical,
    mainEntityOfPage: canonical,
    publisher: {
      "@type": "Organization",
      name: "Trace",
      logo: {
        "@type": "ImageObject",
        url: "https://www.yourtrace.online/trace.png",
      },
    },
  };

  return (
    <GuideShell detail hasJoin jsonLd={[structuredData, breadcrumbSchema, faqSchema]}>
      <article>
        <GuideHero
          crumbs={[{ label: "Comparisons", href: "/compare" }]}
          label="Comparison guide"
          title={page.heroTitle}
          lede={page.heroDescription}
        />

        <div className="gp-wrap">
          <p className="gp-intro">{page.intro}</p>
        </div>

        <section className="gp-wrap gp-block" aria-labelledby="cmp-table-title">
          <div className="gp-table-head">
            <span className="gp-label">Side by side</span>
            <h2 id="cmp-table-title">{page.comparisonTitle}</h2>
          </div>
          <table className="gp-table">
            <thead>
              <tr>
                <th scope="col">Comparison</th>
                <th scope="col" className="is-trace">Trace</th>
                <th scope="col">Alternative</th>
              </tr>
            </thead>
            <tbody>
              {page.comparisonRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td className="is-trace" data-label="Trace">{row.trace}</td>
                  <td data-label="Alternative">{row.alternative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="gp-wrap gp-prose" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }}>
          {page.sections.map((section, i) => (
            <GuideRow key={section.title} id={`cmp-section-${i}`} title={section.title}>
              <p>{section.body}</p>
            </GuideRow>
          ))}
        </div>

        <GuideNote
          title="If you want the workflow, not just the idea"
          text="These public pages explain the category. The actual value of Trace is still inside the product: daily topic grouping, faster catch-up, and a cleaner reading habit."
          actions={[{ href: "/feed", label: "Start with Trace", primary: true }]}
        />

        <GuideFaq items={page.faq} />

        <section className="gp-wrap" style={{ paddingBottom: "clamp(56px,6.5vw,104px)" }} aria-label="Related reading">
          <GuideGroup id="related-title" title="Related comparisons" items={relatedEntries} go="Read it" columns={relatedEntries.length > 3 ? 2 : 3} />
          <div className="gp-hero-links">
            <Link href="/compare" className="gp-link">All comparisons</Link>
            <Link href="/blog" className="gp-link">Guides</Link>
            <a href="/feed" className="gp-link">Today&apos;s briefing</a>
          </div>
        </section>
      </article>

      <GuideEnd
        title={<>Get the brief in your inbox <em>every morning</em></>}
        text="We read over 100 sources and send the day's most important tech and AI stories in one short email."
        source="compare"
      />

      <GuideBrowse current="compare" />
    </GuideShell>
  );
}
