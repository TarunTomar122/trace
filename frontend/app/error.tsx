"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import StatusPage, { STATUS_TITLE_ID, type StatusCard } from "@/components/StatusPage";

const CARDS: StatusCard[] = [
  { title: "Trace Daily", text: "The ten stories that mattered in tech each day", href: "/brief" },
  // The feed is its own app; like the footer's link, load it as a full page.
  { title: "The feed", text: "Today's stories, each with its sources", href: "/feed", document: true },
  { title: "Guides", text: "Plain tips for beating news overload", href: "/blog" },
];

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const pathname = usePathname();
  // A value thrown in a client component may not be an Error; only server errors carry a digest.
  const digest =
    error instanceof Error && "digest" in error && typeof error.digest === "string" ? error.digest : null;

  useEffect(() => {
    console.error(error);
  }, [error]);

  // Move focus to the headline so screen readers announce the failure.
  useEffect(() => {
    document.getElementById(STATUS_TITLE_ID)?.focus();
  }, []);

  return (
    <StatusPage
      note="Something went wrong"
      title="This page didn't load"
      lede="Something broke on our side, not yours. Trying again usually fixes it."
      actions={
        <>
          {/* retry() re-fetches the segment and re-renders it. */}
          <button type="button" onClick={() => retry()} className="st-btn st-btn-dark">
            Try again
          </button>
          {/* The boundary only clears on a route change, so on the homepage itself a plain
              link to "/" would do nothing; retry instead. */}
          <Link
            href="/"
            className="st-btn st-btn-line"
            onClick={(event) => {
              if (pathname === "/") {
                event.preventDefault();
                retry();
              }
            }}
          >
            Go to the homepage
          </Link>
        </>
      }
      fine={
        <>
          Still broken? <Link href="/contact">Tell us what you were doing</Link> and we&rsquo;ll look into it.
          {digest ? <span className="st-ref">Error ref: {digest}</span> : null}
        </>
      }
      // A link to the page that just failed would be a dead click (same path, boundary stays).
      cards={CARDS.filter((card) => card.href !== pathname).slice(0, 2)}
    />
  );
}
