import Link from "next/link";
import { ArticleImage } from "@/components/ArticleImage";
import { BLOG_CATEGORIES, isoDay, type BlogListPost } from "./categories";

/** The index and its topic archives; the current one is marked, not linked away from. */
export function TopicNav({ active }: { active: string }) {
  const items = [{ key: "all", label: "All guides", href: "/blog" }].concat(
    BLOG_CATEGORIES.map((category) => ({ key: category.key, label: category.label, href: `/blog/category/${category.key}` })),
  );
  return (
    <nav aria-label="Guide topics" className="tb-topics">
      <ul>
        {items.map((item) => (
          <li key={item.key}>
            <Link href={item.href} aria-current={item.key === active ? "page" : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const SHORT_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function PostDate({ value }: { value: string }) {
  const day = isoDay(value);
  if (!day) return <span>{value}</span>;
  return <time dateTime={day}>{SHORT_DATE.format(new Date(`${day}T00:00:00Z`))}</time>;
}

/**
 * The newest guide, set large at the top of the index: picture beside the
 * headline, the whole block one link (the headline's link stretches over it).
 */
export function LeadPost({ post }: { post: BlogListPost }) {
  return (
    <article className="tb-lead">
      <div className="tb-lead-img">
        <ArticleImage thumbnail={post.image} title={post.title} alt="" className="tb-img" />
      </div>
      <div className="tb-lead-text">
        <p className="tb-kicker">
          <span>Latest</span> {post.tag}
        </p>
        <h2 className="tb-lead-title">
          <Link href={`/blog/${post.slug}`} className="tb-stretch">
            {post.title}
          </Link>
        </h2>
        <p className="tb-lead-ex">{post.excerpt}</p>
        <p className="tb-when">
          <PostDate value={post.date} />
          <span>{post.readTime}</span>
        </p>
      </div>
    </article>
  );
}

/**
 * A reading list of guides: date and topic in the margin, headline and
 * excerpt, a small picture. Used by the index, the topic archives and the
 * related guides under a post.
 */
export default function PostList({
  posts,
  headingLevel = "h2",
  compact = false,
}: {
  posts: BlogListPost[];
  headingLevel?: "h2" | "h3";
  /** Related guides: no pictures, a tighter rhythm. */
  compact?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <ol className={`tb-list${compact ? " is-compact" : ""}`}>
      {posts.map((post) => (
        <li key={post.slug} className="tb-row">
          <p className="tb-row-meta">
            <span className="tb-kicker">{post.tag}</span>
            <PostDate value={post.date} />
          </p>
          <div className="tb-row-text">
            <Heading className="tb-row-title">
              <Link href={`/blog/${post.slug}`} className="tb-stretch">
                {post.title}
              </Link>
            </Heading>
            <p className="tb-row-ex">{post.excerpt}</p>
            <p className="tb-row-time">{post.readTime}</p>
          </div>
          {!compact && (
            <div className="tb-row-img" aria-hidden="true">
              <ArticleImage thumbnail={post.image} title={post.title} alt="" className="tb-img" loading="lazy" />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
