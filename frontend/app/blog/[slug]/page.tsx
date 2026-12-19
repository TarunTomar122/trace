import type { Metadata } from "next";
import type React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import EditorialArticleShell from "@/components/EditorialArticleShell";
import { BlogEmailCard, InlineTraceCTA } from "@/components/BlogCTA";
import { ArticleImage } from "@/components/ArticleImage";
import { blogPosts } from "../content";
import { standaloneBlogPosts } from "../standalone-content";
import { blogCategory, isoDay, type BlogListPost } from "../categories";
import PostList from "../PostList";
import { NOINDEX_ROBOTS } from "@/lib/indexing";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OPEN_GRAPH,
  DEFAULT_TWITTER_IMAGE,
  generateBreadcrumbSchema,
  generateFAQSchema,
  metadataTitle,
  SITE_BASE_URL,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function RichParagraph({ children }: { children: string }) {
  return (
    <ReactMarkdown
      components={{
        p: ({ children: content }) => <p>{content}</p>,
        a: ({ href = "", children: content }) =>
          href.startsWith("/") ? (
            <Link href={href}>{content}</Link>
          ) : (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

// Bullets only get [text](href) links: full markdown would turn bullets that
// start with "1. ..." into nested lists.
function InlineLinks({ children }: { children: string }) {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of children.matchAll(pattern)) {
    const [whole, label, href] = match;
    const at = match.index ?? 0;
    if (at > last) parts.push(children.slice(last, at));
    parts.push(
      href.startsWith("/") ? (
        <Link key={at} href={href}>{label}</Link>
      ) : (
        <a key={at} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
      ),
    );
    last = at + whole.length;
  }
  if (last < children.length) parts.push(children.slice(last));
  return <>{parts}</>;
}

function headingId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Blog | Trace"
    };
  }

  const baseUrl = "https://www.yourtrace.online";
  const url = `${baseUrl}/blog/${post.slug}`;

  return {
    title: metadataTitle(post.title),
    description: post.excerpt,
    alternates: {
      canonical: url
    },
    // Thin or off-topic posts stay readable and keep passing links, out of Google (lib/indexing.ts).
    ...(post.noindex ? { robots: NOINDEX_ROBOTS } : {}),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      ...DEFAULT_OPEN_GRAPH,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [DEFAULT_TWITTER_IMAGE],
    }
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `https://www.yourtrace.online/blog/${post.slug}`;
  // "April 25, 2026" parses in the build machine's time zone (UK summer time made it the 24th, 23:00 UTC).
  const toIso = (value: string) => {
    const parsed = new Date(/^\d{4}-/.test(value) ? value : `${value} UTC`);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  };
  const publishedIso = toIso(post.date);
  const modifiedIso = post.updated ? toIso(post.updated) ?? publishedIso : publishedIso;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Trace", url: SITE_BASE_URL },
    { name: "Blog", url: `${SITE_BASE_URL}/blog` },
    { name: post.title, url: canonicalUrl },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": DEFAULT_OG_IMAGE.url,
    "datePublished": publishedIso,
    "dateModified": modifiedIso,
    "author": {
      "@type": "Person",
      "name": post.author,
      "url": "https://www.yourtrace.online/about",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Trace",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.yourtrace.online/trace.webp",
      },
    },
    "mainEntityOfPage": canonicalUrl,
    "url": canonicalUrl,
  };

  // relatedSlugs can name standalone posts too (e.g. best-ai-news-apps-2026).
  const relatedPosts: BlogListPost[] = (
    post.relatedSlugs?.length
      ? post.relatedSlugs
          .map((slug) =>
            blogPosts.find((candidate) => candidate.slug === slug) ??
            standaloneBlogPosts.find((candidate) => candidate.slug === slug),
          )
          .filter((candidate) => candidate !== undefined)
      : [
          ...blogPosts.filter((p) => p.slug !== post.slug && p.tag === post.tag),
          ...blogPosts.filter((p) => p.slug !== post.slug && p.tag !== post.tag && p.category === post.category),
        ]
  )
    .filter((p, index, all) => all.findIndex((candidate) => candidate.slug === p.slug) === index)
    .slice(0, 3);
  // The email ask follows the intro; the feed pitch waits until mid-article so the two don't stack.
  const feedCtaIndex = Math.max(1, Math.floor(post.sections.length / 2));

  const category = blogCategory(post.category);
  const shownDate = post.updated && post.updated !== post.date ? post.updated : post.date;
  const headings = post.sections
    .map((section) => section.heading)
    .filter((heading): heading is string => Boolean(heading));

  return (
    <EditorialArticleShell bare>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {post.faqs && post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(post.faqs)) }}
        />
      )}

      <article className="tb-article">
        <header className="tb-col">
          <nav aria-label="Breadcrumb" className="tb-crumbs">
            <ol>
              <li><Link href="/blog">Blog</Link></li>
              {category && (
                <li><Link href={`/blog/category/${category.key}`}>{category.label}</Link></li>
              )}
            </ol>
          </nav>

          <div className="tb-art-head">
            <p className="tb-tag">{post.tag}</p>
            <h1 className="tb-title">{post.title}</h1>
            <p className="tb-art-deck">{post.subtitle}</p>
            <p className="tb-byline">
              <span>By <Link href="/about">{post.author}</Link></span>
              <span>{post.readTime}</span>
              <span>
                {shownDate !== post.date ? "Updated " : ""}
                <time dateTime={isoDay(shownDate)}>{shownDate}</time>
              </span>
            </p>
          </div>
        </header>

        <div className="tb-hero">
          <ArticleImage
            thumbnail={post.image}
            title={post.title}
            alt={post.title}
            className="tb-img"
          />
        </div>

        <div className="tb-col">
          {headings.length > 2 && (
            <nav aria-labelledby="toc-title" className="tb-toc">
              <p id="toc-title" className="tb-label">In this guide</p>
              <ol>
                {headings.map((heading) => (
                  <li key={heading}>
                    <a href={`#${headingId(heading)}`}>{heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="tb-prose">
            {post.sections.map((section, index) => (
              <section key={`${post.slug}-section-${index}`}>
                {section.heading && <h2 id={headingId(section.heading)}>{section.heading}</h2>}
                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <RichParagraph
                    key={`${post.slug}-section-${index}-paragraph-${paragraphIndex}`}
                  >
                    {paragraph}
                  </RichParagraph>
                ))}
                {section.bullets && (
                  // break-words: some bullets carry long feed URLs that would overflow a phone screen.
                  <ul className="break-words">
                    {section.bullets.map((bullet, bulletIndex) => (
                      <li key={`${post.slug}-section-${index}-bullet-${bulletIndex}`}><InlineLinks>{bullet}</InlineLinks></li>
                    ))}
                  </ul>
                )}
                {index === 0 && <BlogEmailCard slug={post.slug} placement="intro" />}
                {index === feedCtaIndex && (
                  <InlineTraceCTA
                    slug={post.slug}
                    heading={post.ctaHeading}
                    blurb={post.ctaBlurb}
                    buttonLabel={post.ctaButton}
                  />
                )}
              </section>
            ))}
          </div>

          {post.faqs && post.faqs.length > 0 && (
            <section className="tb-aux" aria-labelledby="faq-title">
              <h2 id="faq-title" className="tb-aux-title">FAQ</h2>
              <div className="tb-faq">
                {post.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="tb-faq-q">{faq.question}</h3>
                    <p className="tb-faq-a">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {post.sources.length > 0 && (
            <section className="tb-aux" aria-labelledby="sources-title">
              <h2 id="sources-title" className="tb-aux-title">Sources &amp; further reading</h2>
              <ol className="tb-sources">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <p>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.title}
                      </a>
                      {source.publisher ? <span> · {source.publisher}</span> : null}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* CTA: the daily email, with the feed link underneath */}
          <BlogEmailCard slug={post.slug} placement="end" />

          {relatedPosts.length > 0 && (
            <section className="tb-aux" aria-labelledby="related-title">
              <h2 id="related-title" className="tb-aux-title">Related articles</h2>
              <PostList posts={relatedPosts} headingLevel="h3" compact />
            </section>
          )}

          <nav aria-label="More from Trace" className="tb-more">
            <p className="tb-label">More from Trace</p>
            <ul>
              {[
                { href: "/blog", label: "All articles" },
                { href: "/compare", label: "Compare guides" },
                { href: "/tools", label: "Free tools" },
                { href: `/feed?utm_source=blog&utm_medium=bottom_nav&utm_campaign=${post.slug}`, label: "Today's briefing" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
    </EditorialArticleShell>
  );
}
