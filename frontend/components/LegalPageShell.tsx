import type { ReactNode } from 'react';
import Link from 'next/link';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { TRACE_PAGES_CSS } from '@/lib/trace-pages-css';

export type LegalTab = 'about' | 'privacy' | 'terms' | 'contact' | 'delete-account';

/** A section of a long page, listed under "On this page". `id` matches the section's id. */
export type LegalSection = { id: string; label: string };

const BASE_TABS: { id: LegalTab; href: string; label: string }[] = [
  { id: 'about', href: '/about', label: 'About' },
  { id: 'privacy', href: '/privacy-policy', label: 'Privacy' },
  { id: 'terms', href: '/terms', label: 'Terms' },
  { id: 'contact', href: '/contact', label: 'Contact' },
];

const EYEBROW: Record<LegalTab, string> = {
  about: 'Trace',
  privacy: 'Trace · Legal',
  terms: 'Trace · Legal',
  contact: 'Trace',
  'delete-account': 'Trace · Account',
};

/**
 * About, Privacy, Terms, Contact and Delete account: the site header and
 * footer around a serif title, a rail of these pages (plus the page's own
 * sections, when it has many) and one reading column. Styles: lib/trace-pages-css.ts.
 */
export default function LegalPageShell({
  activeTab,
  title,
  subtitle,
  updated,
  sections,
  children,
  showDeleteTab = false,
}: {
  activeTab: LegalTab;
  /** The h1. A node so a page can set one word in the italic accent. */
  title: ReactNode;
  subtitle?: string;
  /** "Last Updated" date, shown under the title. */
  updated?: string;
  sections?: LegalSection[];
  children: ReactNode;
  showDeleteTab?: boolean;
}) {
  const tabs = showDeleteTab
    ? [...BASE_TABS, { id: 'delete-account' as const, href: '/delete-account', label: 'Delete Account' }]
    : BASE_TABS;
  const contents = sections && sections.length > 0 ? sections : null;
  const tocLinks = contents ? (
    <ul>
      {contents.map((s) => (
        <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>
      ))}
    </ul>
  ) : null;

  return (
    <>
      <PublicHeader />
      <div className={`tp ${HOME_FONT_VARS}`}>
        <style>{TRACE_PAGES_CSS}</style>
        <main>
          <header className="tp-wrap tp-hero">
            <p className="tp-label">{EYEBROW[activeTab]}</p>
            <h1>{title}</h1>
            {subtitle ? <p className="tp-lede">{subtitle}</p> : null}
            {updated ? <p className="tp-updated">Last Updated: {updated}</p> : null}
          </header>

          <div className="tp-wrap tp-body">
            <aside className="tp-rail">
              <nav aria-label="Trace pages">
                <b>Trace</b>
                <ul>
                  {tabs.map((tab) => (
                    <li key={tab.id}>
                      {activeTab === tab.id ? (
                        <span aria-current="page">{tab.label}</span>
                      ) : (
                        <Link href={tab.href}>{tab.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              {tocLinks ? (
                <>
                  <nav className="tp-toc" aria-label="On this page">
                    <b>On this page</b>
                    {tocLinks}
                  </nav>
                  <details className="tp-toc-phone">
                    <summary>On this page</summary>
                    <nav aria-label="On this page (list)">{tocLinks}</nav>
                  </details>
                </>
              ) : null}
            </aside>

            <article className="tp-prose">{children}</article>
          </div>
        </main>
      </div>
      <Footer variant="landing" stocksBrewMedium="legal_footer" />
    </>
  );
}
