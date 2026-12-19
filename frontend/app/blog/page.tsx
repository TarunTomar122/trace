import type { Metadata } from "next";
import Link from "next/link";
import EditorialArticleShell from "@/components/EditorialArticleShell";
import { BlogEmailCard } from "@/components/BlogCTA";
import PostList, { LeadPost, TopicNav } from "./PostList";
import { blogPosts } from "./content";
import { standaloneBlogPosts } from "./standalone-content";
import { generateCollectionPageSchema, SITE_BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog | Trace | Tech News, Productivity & AI Insights",
  description:
    "Read expert guides on staying updated with tech news, beating information overload, and building better news consumption habits. AI-powered tools, RSS readers, and productivity tips for developers and tech professionals.",
  alternates: {
    canonical: "https://www.yourtrace.online/blog"
  },
  openGraph: {
    title: "Blog | Trace | Tech News, Productivity & AI Insights",
    description:
      "Expert guides on staying updated with tech news, beating information overload, and building better news consumption habits.",
    url: "https://www.yourtrace.online/blog",
    siteName: "Trace",
    type: "website",
    images: [{ url: "https://www.yourtrace.online/opengraph-image", width: 1200, height: 630, alt: "Trace Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Trace",
    description:
      "Expert guides on staying updated with tech news, beating information overload, and building better news consumption habits.",
    images: ["https://www.yourtrace.online/twitter-image"],
  }
};

export default function BlogPage() {
  const allPosts = [
    ...blogPosts.map((post) => ({ ...post, isStandalone: false })),
    ...standaloneBlogPosts.map((post) => ({ ...post, isStandalone: true })),
  ]
    .filter((post, index, posts) => posts.findIndex((candidate) => candidate.slug === post.slug) === index)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const [featuredPost, ...remainingPosts] = allPosts;

  const collectionSchema = generateCollectionPageSchema(
    "Blog | Trace | Tech News, Productivity & AI Insights",
    "Expert guides on staying updated with tech news, beating information overload, and building better information consumption habits.",
    `${SITE_BASE_URL}/blog`,
    [
      ...blogPosts.map((p) => `${SITE_BASE_URL}/blog/${p.slug}`),
      ...standaloneBlogPosts.map((p) => `${SITE_BASE_URL}/blog/${p.slug}`),
    ],
  );

  return (
    <EditorialArticleShell bare>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="tb-wrap">
        <header className="tb-mast">
          <p className="tb-label">Trace guides</p>
          <h1 className="tb-h1">
            Guides &amp; insights for <em>smarter</em> tech reading
          </h1>
          <div className="tb-mast-side">
            <p className="tb-deck">
              Expert guides on tech news aggregation, productivity, AI tools, and building better information diets.
              Written for developers, founders, and anyone drowning in tabs.
            </p>
            <Link href="/feed?utm_source=blog&utm_medium=hero&utm_campaign=blog_index" className="tb-btn">
              Read today&apos;s tech brief
            </Link>
          </div>
        </header>
        <TopicNav active="all" />

        <LeadPost post={featuredPost} />

        <section className="tb-index" aria-labelledby="all-guides">
          <div className="tb-index-head">
            <h2 id="all-guides" className="tb-label">All guides</h2>
            <p>{allPosts.length} guides, newest first</p>
          </div>
          <PostList posts={remainingPosts} headingLevel="h3" />
        </section>
      </div>

      {/* The Trace Daily signup (there is no separate posts email). */}
      <section className="tb-end" aria-label="Subscribe to Trace Daily">
        <BlogEmailCard slug="blog-index" placement="end" />
      </section>
    </EditorialArticleShell>
  );
}
