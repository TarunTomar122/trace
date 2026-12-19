import type { Metadata } from "next";
import Link from "next/link";
import StatusPage from "@/components/StatusPage";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Trace",
  description: "The page you are looking for does not exist.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <StatusPage
      note="Page not found"
      title="Nothing lives at this address"
      lede="The link may be mistyped, or the page has moved. Today's news is still a click away."
      actions={
        <>
          {/* The feed is its own app; like the footer's link, load it as a full page. */}
          <a href="/feed" className="st-btn st-btn-dark">
            Open today&rsquo;s feed
          </a>
          <Link href="/" className="st-btn st-btn-line">
            Go to the homepage
          </Link>
        </>
      }
      cards={[
        { title: "Trace Daily", text: "The ten stories that mattered in tech each day", href: "/brief" },
        { title: "How it works", text: "How stories are picked and summed up", href: "/how-it-works" },
        { title: "Guides", text: "Plain tips for beating news overload", href: "/blog" },
      ]}
    />
  );
}
