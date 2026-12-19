import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialArticleShell from "@/components/EditorialArticleShell";
import { BlogEmailCard } from "@/components/BlogCTA";
import { BLOG_CATEGORIES, blogCategory } from "../../categories";
import PostList, { TopicNav } from "../../PostList";
import { blogPosts } from "../../content";
import { standaloneBlogPosts } from "../../standalone-content";
import { NOINDEX_ROBOTS } from "@/lib/indexing";
import {
  DEFAULT_OPEN_GRAPH,
  DEFAULT_TWITTER_IMAGE,
  generateBreadcrumbSchema,
  generateCollectionPageSchema,
  SITE_BASE_URL,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{
    category: string;
  }>;
};

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((category) => ({ category: category.key }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = blogCategory(category);

  if (!meta) {
    return { title: "Category Not Found | Trace Blog" };
  }

  const title = `${meta.label} | Trace Blog`;
  const description = meta.description;
  const url = `${SITE_BASE_URL}/blog/category/${category}`;

  // An archive whose posts are all noindexed (lib/indexing.ts) has nothing for Google either.
  const indexable = [...blogPosts, ...standaloneBlogPosts].some((post) => post.category === category && !post.noindex);

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(indexable ? {} : { robots: NOINDEX_ROBOTS }),
    openGraph: {
      ...DEFAULT_OPEN_GRAPH,
      title,
      description,
      url,
      siteName: "Trace",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const meta = blogCategory(category);

  if (!meta) {
    notFound();
  }

  const posts = [
    ...blogPosts.filter((p) => p.category === category),
    ...standaloneBlogPosts.filter((p) => p.category === category),
  ]
    .filter((post, index, all) => all.findIndex((candidate) => candidate.slug === post.slug) === index)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const categoryUrl = `${SITE_BASE_URL}/blog/category/${category}`;

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Trace", url: SITE_BASE_URL },
    { name: "Blog", url: `${SITE_BASE_URL}/blog` },
    { name: meta.label, url: categoryUrl },
  ]);

  const collectionSchema = generateCollectionPageSchema(
    `${meta.label} | Trace Blog`,
    meta.description,
    categoryUrl,
    posts.map((p) => `${SITE_BASE_URL}/blog/${p.slug}`),
  );

  return (
    <EditorialArticleShell bare>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="tb-wrap">
        <header className="tb-mast">
          <p className="tb-label">
            <Link href="/blog">Trace guides</Link>
          </p>
          <h1 className="tb-h1">{meta.label}</h1>
          <div className="tb-mast-side">
            <p className="tb-deck">{meta.description}</p>
          </div>
        </header>
        <TopicNav active={category} />

        <section className="tb-index" aria-labelledby="topic-guides">
          <div className="tb-index-head">
            <h2 id="topic-guides" className="tb-label">{meta.label}</h2>
            <p>{posts.length === 1 ? "1 guide" : `${posts.length} guides`}, newest first</p>
          </div>
          {posts.length === 0 ? (
            <p className="tb-empty">
              No articles in this category yet. <Link href="/blog">Browse all guides</Link>
            </p>
          ) : (
            <PostList posts={posts} />
          )}
        </section>
      </div>

      <section className="tb-end" aria-label="Subscribe to Trace Daily">
        <BlogEmailCard slug={`blog-category-${category}`} placement="end" />
      </section>
    </EditorialArticleShell>
  );
}
