import type { ReactNode } from "react";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import { STATUS_CSS } from "@/lib/status-css";
import { HOME_FONT_VARS } from "@/lib/home-fonts";

/** One place to go next, listed under the buttons. */
export type StatusCard = {
  title: string;
  text: string;
  href: string;
  /** Legacy pastel tint from the old card design; no longer drawn. */
  tint?: "yellow" | "cyan" | "pink" | "green";
  /** A same-site URL that must be a full page load (the feed app), like the footer's links. */
  document?: boolean;
};

/** id of the page heading; error.tsx focuses it so the failure is announced. */
export const STATUS_TITLE_ID = "status-title";

/**
 * Shared layout for the error boundary, the 404s and the missing shared story:
 * the site header and footer around one calm block in the landing's type
 * (display serif headline, readable sans, cobalt accents). Safe to render
 * from a client component (error.tsx) as well as a server one (not-found.tsx).
 */
export default function StatusPage({
  note,
  title,
  lede,
  actions,
  fine,
  cards = [],
}: {
  /** Short eyebrow above the headline ("Page not found"). */
  note: string;
  title: string;
  lede: string;
  /** The buttons row (`st-btn` links or buttons). */
  actions: ReactNode;
  /** Optional quiet line under the buttons. */
  fine?: ReactNode;
  /** Optional other places to read, shown as a short list. */
  cards?: StatusCard[];
}) {
  return (
    <div className={`st ${HOME_FONT_VARS}`}>
      <style>{STATUS_CSS}</style>
      <PublicHeader />
      <main className="st-main">
        <div className="st-wrap">
          <p className="st-label" aria-hidden="true">{note}</p>
          <h1 id={STATUS_TITLE_ID} tabIndex={-1} className="st-h1">{title}</h1>
          <p className="st-lede">{lede}</p>
          <div className="st-btns">{actions}</div>
          {fine ? <p className="st-fine">{fine}</p> : null}
        </div>
        {cards.length > 0 ? (
          <nav className="st-more" aria-labelledby="status-more">
            <h2 id="status-more" className="st-more-h">Or read</h2>
            <ul className="st-list">
              {cards.map((card) => {
                const body = (
                  <>
                    <span className="st-item-title">{card.title}</span>
                    <span className="st-item-text">{card.text}</span>
                  </>
                );
                return (
                  <li key={card.href}>
                    {card.document ? (
                      <a href={card.href} className="st-item">{body}</a>
                    ) : (
                      <Link href={card.href} className="st-item">{body}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
      </main>
      <Footer variant="landing" />
    </div>
  );
}
