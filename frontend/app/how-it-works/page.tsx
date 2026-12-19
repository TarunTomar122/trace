import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import HowItWorksContent from "./HowItWorksContent";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
import { EDITORIAL_CSS } from "@/lib/editorial-pages-css";
import { HOW_CSS } from "@/lib/how-css";
import { HOME_FONT_VARS } from "@/lib/home-fonts";

export const metadata: Metadata = {
  title: "How Trace Turns Noise Into a Daily Brief | Trace",
  description:
    "From sources to signal. See how Trace groups, summarizes, and delivers what matters. A visual walkthrough of how your chaotic feeds become a clean daily brief.",
  alternates: { canonical: "https://www.yourtrace.online/how-it-works" },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "How Trace Turns Noise Into a Daily Brief | Trace",
    description:
      "From sources to signal. See how Trace groups, summarizes, and delivers what matters.",
    url: "https://www.yourtrace.online/how-it-works",
    siteName: "Trace",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Trace Turns Noise Into a Daily Brief | Trace",
    description:
      "From sources to signal. See how Trace groups, summarizes, and delivers what matters.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function HowItWorksPage() {
  return (
    <div className={`ed hw ${HOME_FONT_VARS}`}>
      <style>{EDITORIAL_CSS}</style>
      <style>{HOW_CSS}</style>
      <PublicHeader subscribeHref="#join" />
      <main>
        <section className="wrap hero" aria-labelledby="how-title">
          <span className="label">How Trace works</span>
          <h1 id="how-title">A hundred sources in. <em>One</em> page out.</h1>
          <p className="lede">
            Every morning Trace reads more than 100 tech sites, forums and launch boards, folds every report of the same
            event into one story and sums it up in a few lines, sources attached. You’re caught up in about five minutes.
          </p>
          <div className="btns">
            <Link href="/brief" className="btn">Read today’s brief</Link>
            <Link href="/feed?utm_source=site&utm_medium=how_it_works" className="btn btn-soft">Open the feed</Link>
          </div>
        </section>

        <HowItWorksContent />
      </main>
      <Footer variant="landing" />
    </div>
  );
}
