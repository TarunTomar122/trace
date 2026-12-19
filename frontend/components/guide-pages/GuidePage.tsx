import type { ReactNode } from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import LandingHeroSignup, { type SignupSource } from '@/components/feed-v2/LandingHeroSignup';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { GUIDE_PAGES_CSS } from '@/lib/guide-pages-css';

/**
 * Shared template for the browsing guides: /compare, /newsletters,
 * /solutions, /use-cases and their detail pages. Styles live in
 * lib/guide-pages-css.ts (scoped to `.gp`).
 */

export type GuideHub = 'compare' | 'newsletters' | 'solutions' | 'use-cases';

/** The other places to browse, shown at the foot of every guide page. */
const HUBS: { key: GuideHub | 'blog'; href: string; title: string; text: string }[] = [
  { key: 'compare', href: '/compare', title: 'Comparisons', text: 'Trace next to RSS readers, news apps and read-later tools.' },
  { key: 'newsletters', href: '/newsletters', title: 'Newsletter reviews', text: 'What popular tech newsletters cover, with pros and cons.' },
  { key: 'solutions', href: '/solutions', title: 'Solutions', text: 'Common reading problems and how a daily brief helps.' },
  { key: 'use-cases', href: '/use-cases', title: 'Use cases', text: 'How founders, developers, PMs and others use Trace.' },
  { key: 'blog', href: '/blog', title: 'Guides', text: 'Longer roundups, alternatives and how-tos.' },
];

/**
 * Internal link that leaves the Next app for /feed (a full page load, as the
 * site footer does), a new tab for external URLs, and <Link> otherwise.
 */
export function GuideLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (/^\/feed(\/|\?|#|$)/.test(href)) {
    return <a href={href} className={className}>{children}</a>;
  }
  return <Link href={href} className={className}>{children}</Link>;
}

export function GuideShell({
  detail = false,
  hasJoin = false,
  jsonLd = [],
  children,
}: {
  detail?: boolean;
  /** The page ends with the email form (#join), so the header's Subscribe points there. */
  hasJoin?: boolean;
  /** Each entry becomes its own JSON-LD script. */
  jsonLd?: unknown[];
  children: ReactNode;
}) {
  return (
    <div className={`gp ${HOME_FONT_VARS}`}>
      <style>{GUIDE_PAGES_CSS}</style>
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
      <PublicHeader subscribeHref={hasJoin ? '#join' : undefined} />
      <main className={detail ? 'gp-detail' : undefined}>{children}</main>
      <Footer variant="landing" />
    </div>
  );
}

export function GuideHero({
  crumbs,
  label,
  title,
  lede,
  children,
}: {
  /** Parent pages, nearest last; the current page is not repeated. */
  crumbs?: { label: string; href: string }[];
  label?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="gp-wrap gp-hero">
      {crumbs?.length ? (
        <nav aria-label="Breadcrumb" className="gp-crumbs">
          {crumbs.map((crumb, i) => (
            <span key={crumb.href} style={{ display: 'contents' }}>
              {i > 0 && <span aria-hidden="true">/</span>}
              <Link href={crumb.href}>{crumb.label}</Link>
            </span>
          ))}
        </nav>
      ) : null}
      {label && <p className="gp-label">{label}</p>}
      <h1>{title}</h1>
      {lede && <p className="gp-lede">{lede}</p>}
      {children}
    </header>
  );
}

export type GuideEntry = {
  href: string;
  title: string;
  text?: string;
  /** A short highlighted word (e.g. frequency) shown before `meta`. */
  tag?: string;
  meta?: string;
};

/** A group of linked entries with its own heading (entries use h3). */
export function GuideGroup({
  id,
  title,
  text,
  items,
  go,
  columns = 2,
}: {
  id: string;
  title: ReactNode;
  text?: ReactNode;
  items: GuideEntry[];
  /** Words for the link at the end of each entry ("Read the review"). */
  go: string;
  columns?: 2 | 3;
}) {
  return (
    <section className="gp-group" aria-labelledby={id}>
      <div className="gp-group-head">
        <h2 id={id}>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      <GuideEntries items={items} go={go} columns={columns} />
    </section>
  );
}

export function GuideEntries({ items, go, columns = 2 }: { items: GuideEntry[]; go: string; columns?: 2 | 3 }) {
  return (
    <ul className={`gp-entries${columns === 3 ? ' is-three' : ''}`}>
      {items.map((item) => (
        <li key={item.href}>
          <GuideLink href={item.href} className="gp-entry">
            <h3>{item.title}</h3>
            {item.text && <p>{item.text}</p>}
            {(item.tag || item.meta) && (
              <span className="gp-meta">
                {item.tag && <b>{item.tag}</b>}
                {item.meta}
              </span>
            )}
            <span className="gp-entry-go" aria-hidden="true">{go}</span>
          </GuideLink>
        </li>
      ))}
    </ul>
  );
}

/** Two-column row: heading on the left, prose (or a list) on the right. */
export function GuideRow({ title, id, children }: { title: ReactNode; id: string; children: ReactNode }) {
  return (
    <section className="gp-row" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function GuideFaq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <section className="gp-wrap gp-block gp-faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions</h2>
      <dl>
        {items.map((item) => (
          <div key={item.question}>
            <dt>{item.question}</dt>
            <dd>{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export type GuideAction = { href: string; label: string; primary?: boolean };

export function GuideActions({ actions }: { actions: GuideAction[] }) {
  return (
    <div className="gp-actions">
      {actions.map((action) => (
        <GuideLink key={action.href} href={action.href} className={`gp-btn ${action.primary ? 'gp-btn-primary' : 'gp-btn-soft'}`}>
          {action.label}
        </GuideLink>
      ))}
    </div>
  );
}

/** A pale panel about Trace itself, inside a detail page. */
export function GuideNote({ title, text, actions }: { title: ReactNode; text: ReactNode; actions: GuideAction[] }) {
  return (
    <section className="gp-wrap" aria-labelledby="note-title">
      <div className="gp-note">
        <div>
          <h2 id="note-title">{title}</h2>
          <p>{text}</p>
        </div>
        <GuideActions actions={actions} />
      </div>
    </section>
  );
}

/** "Keep browsing": the other guide hubs, minus the current one. */
export function GuideBrowse({ current, title = 'Keep browsing' }: { current: GuideHub; title?: ReactNode }) {
  return (
    <section className="gp-wash" aria-labelledby="browse-title">
      <div className="gp-wrap gp-block gp-browse">
        <h2 id="browse-title">{title}</h2>
        <ul>
          {HUBS.filter((hub) => hub.key !== current).map((hub) => (
            <li key={hub.href}>
              <Link href={hub.href}>
                <b>{hub.title}</b>
                <span>{hub.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * The closing block. With `source` it holds the daily-email form (id `join`,
 * the header's Subscribe target, tracked under that source); otherwise it
 * shows `actions`.
 */
export function GuideEnd({
  title,
  text,
  source,
  actions = [],
}: {
  title: ReactNode;
  text: ReactNode;
  source?: SignupSource;
  actions?: GuideAction[];
}) {
  return (
    <section className="gp-wrap gp-block gp-end" id={source ? 'join' : undefined} aria-labelledby="end-title">
      <div>
        <h2 id="end-title">{title}</h2>
        <p>{text}</p>
      </div>
      <div>
        {source ? (
          <>
            <LandingHeroSignup
              placement="box"
              source={source}
              inputId="join-email"
              submitLabel="Get the daily brief"
              placeholder="Your email address"
              showFinePrint={false}
            />
            <small>
              Free every morning. Unsubscribe anytime. <Link href="/terms">Terms</Link> and{' '}
              <Link href="/privacy-policy">privacy</Link>.
            </small>
          </>
        ) : (
          <GuideActions actions={actions} />
        )}
      </div>
    </section>
  );
}

/** Next pages in list order, wrapping around, for "related" lists without hand-picked ones. */
export function nextInOrder<T extends { slug: string }>(items: T[], slug: string, count = 3): T[] {
  const index = items.findIndex((item) => item.slug === slug);
  return Array.from({ length: Math.min(count, items.length - 1) }, (_, step) => items[(index + step + 1) % items.length]);
}
