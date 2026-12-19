import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import PublicHeader from '@/components/PublicHeader';
import { BLOG_CSS } from '@/lib/blog-css';
import { HOME_FONT_VARS } from '@/lib/home-fonts';

/**
 * The blog's frame: site header, the `.tb` stylesheet (lib/blog-css.ts) and
 * the site footer. The 10 static posts (app/blog/<name>/page.tsx) pass their
 * own markup and `slug`, which is wrapped in `.editorial-static-article` and
 * restyled there. The index, topic archives and the dynamic post page pass
 * `bare` and lay out their own <main> content with the `.tb-*` classes.
 */
export default function EditorialArticleShell({
  children,
  slug,
  bare = false,
}: {
  children: ReactNode;
  /** Static post slug, kept on the article for analytics and debugging. */
  slug?: string;
  /** Render children straight into <main> (listing pages, the dynamic post page). */
  bare?: boolean;
}) {
  return (
    <div className={`tb ${HOME_FONT_VARS}`}>
      <style>{BLOG_CSS}</style>
      <PublicHeader />
      <main>
        {bare ? children : <article className="editorial-static-article" data-post={slug}>{children}</article>}
      </main>
      <Footer variant="landing" />
    </div>
  );
}
