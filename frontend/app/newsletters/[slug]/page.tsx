import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { newslettersContent } from "../content";
import {
  DEFAULT_OPEN_GRAPH,
  DEFAULT_TWITTER_IMAGE,
  SITE_BASE_URL,
  generateBreadcrumbSchema,
  metadataTitle,
} from "@/lib/seo";
import {
  GuideBrowse,
  GuideEnd,
  GuideGroup,
  GuideHero,
  GuideLink,
  GuideNote,
  GuideRow,
  GuideShell,
  nextInOrder,
} from "@/components/guide-pages/GuidePage";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newslettersContent.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = newslettersContent.find((p) => p.slug === slug);
  if (!page) return {};
  const url = `https://www.yourtrace.online/newsletters/${slug}`;
  return {
    title: metadataTitle(`${page.name} newsletter review`),
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      ...DEFAULT_OPEN_GRAPH,
      title: `${page.name} Review | Tech Newsletter Reviews | Trace`,
      description: page.description,
      url,
      siteName: "Trace",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.name} Review | Trace`,
      description: page.description,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

export default async function NewsletterDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const page = newslettersContent.find((p) => p.slug === slug);
  if (!page) notFound();

  const pageUrl = `${SITE_BASE_URL}/newsletters/${slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${page.name} newsletter review`,
    description: page.description,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    author: {
      "@type": "Organization",
      name: "Trace",
      url: SITE_BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Trace",
      url: SITE_BASE_URL,
    },
  };
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Trace", url: SITE_BASE_URL },
    { name: "Newsletter Reviews", url: `${SITE_BASE_URL}/newsletters` },
    { name: page.name, url: pageUrl },
  ]);

  // Other reviews with the same cadence first, then the rest in list order.
  const others = nextInOrder(newslettersContent, page.slug, newslettersContent.length - 1);
  const related = [
    ...others.filter((item) => item.frequency === page.frequency),
    ...others.filter((item) => item.frequency !== page.frequency),
  ].slice(0, 3);
  const host = page.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    // One script holding both schemas, as before.
    <GuideShell detail hasJoin jsonLd={[[articleSchema, breadcrumbSchema]]}>
      <article>
        <GuideHero
          crumbs={[{ label: "Newsletter reviews", href: "/newsletters" }]}
          label="Review"
          title={page.name}
          lede={page.description}
        >
          <dl className="gp-facts">
            <div>
              <dt>How often</dt>
              <dd>{page.frequency}</dd>
            </div>
            <div>
              <dt>Covers</dt>
              <dd>{page.topics.join(", ")}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                <GuideLink href={page.url} className="gp-link">{host}</GuideLink>
              </dd>
            </div>
          </dl>
          <div className="gp-actions">
            <GuideLink href={page.url} className="gp-btn gp-btn-soft">Visit {page.name}</GuideLink>
          </div>
        </GuideHero>

        <section className="gp-wash" aria-label="Pros and cons">
          <div className="gp-wrap gp-block gp-pair">
            <div>
              <h2 id="pros-title">Pros</h2>
              <ul className="gp-ticks" aria-labelledby="pros-title">
                {page.pros.map((pro) => (
                  <li key={pro}>{pro}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 id="cons-title">Cons</h2>
              <ul className="gp-ticks is-cons" aria-labelledby="cons-title">
                {page.cons.map((con) => (
                  <li key={con}>{con}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="gp-wrap gp-block">
          <GuideRow id="method-title" title="How we reviewed it">
            <p>
              We assessed {page.name} on its {page.frequency.toLowerCase()} publishing cadence,
              coverage of {page.topics.join(", ")}, signal-to-noise ratio, and the amount of
              context each issue gives readers. Nothing here is sponsored or paid for by the
              newsletter. Use the pros and cons above to decide whether its format fits your
              own news routine.
            </p>
          </GuideRow>
        </div>

        <GuideNote
          title="Want a better way than managing newsletters?"
          text="Trace is a free daily brief of tech and AI news from 100+ sources, grouping coverage of the same event into one story with links to each original report. We make it."
          actions={[{ href: "/compare", label: "See how Trace compares", primary: true }]}
        />

        <section className="gp-wrap gp-block" aria-label="More reviews">
          <GuideGroup
            id="related-title"
            title="More newsletter reviews"
            items={related.map((item) => ({
              href: `/newsletters/${item.slug}`,
              title: item.name,
              text: item.description,
              tag: item.frequency,
              meta: item.topics.join(", "),
            }))}
            go="Read the review"
            columns={3}
          />
          <div className="gp-hero-links">
            <Link href="/newsletters" className="gp-link">All reviews</Link>
            <Link href="/compare" className="gp-link">Compare tools</Link>
            <a href="/feed" className="gp-link">Get started</a>
          </div>
        </section>
      </article>

      <GuideEnd
        title={<>Get Trace Daily in your inbox <em>every morning</em></>}
        text="We read over 100 sources and send the day's most important tech and AI stories in one short email."
        source="newsletters"
      />

      <GuideBrowse current="newsletters" />
    </GuideShell>
  );
}
