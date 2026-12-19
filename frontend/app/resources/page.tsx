import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE } from "@/lib/seo";
import { EDITORIAL_CSS } from "@/lib/editorial-pages-css";
import { RESOURCES_CSS } from "@/lib/resources-css";
import { HOME_FONT_VARS } from "@/lib/home-fonts";

export const metadata: Metadata = {
  title: "Tech Reading Resources, Guides & Comparisons | Trace",
  description:
    "Guides, tools, comparisons, and templates to help you build a better tech reading workflow.",
  alternates: { canonical: "https://www.yourtrace.online/resources" },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "Tech Reading Resources, Guides & Comparisons | Trace",
    description:
      "Guides, tools, comparisons, and templates for building a better tech reading workflow.",
    url: "https://www.yourtrace.online/resources",
    siteName: "Trace",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Reading Resources, Guides & Comparisons | Trace",
    description:
      "Guides, tools, comparisons, and templates for building a better tech reading workflow.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const RESOURCE_SECTIONS = [
  {
    title: "Guides",
    description: "Practical walkthroughs for building better tech news habits.",
    links: [
      { label: "What Is a Developer News Aggregator?", href: "/blog/developer-news-aggregator-guide" },
      { label: "How to Stay Updated with Tech News", href: "/blog/how-to-stay-updated-with-tech-news" },
      { label: "Daily Tech Briefing Guide", href: "/blog/daily-tech-briefing-guide" },
      { label: "Information Overload Solutions", href: "/blog/information-overload-solutions" },
      { label: "AI News Digest Tools Compared", href: "/blog/ai-news-digest-tools" },
      { label: "The Best Way to Keep Up With AI News Daily", href: "/blog/best-way-to-keep-up-with-ai-news-daily" },
      { label: "Daily Tech News Summary App, With Source Links", href: "/blog/daily-tech-news-summary-with-sources" },
      { label: "Best Tech News Aggregator Apps 2026", href: "/blog/best-tech-news-aggregator-apps" },
    ],
  },
  {
    title: "Comparisons",
    description: "Alternatives to the apps you use now, and Trace side by side with other tools and workflows.",
    links: [
      { label: "Feedly alternatives", href: "/blog/feedly-alternatives" },
      { label: "Flipboard alternatives", href: "/blog/flipboard-alternatives" },
      { label: "Google News alternatives", href: "/blog/google-news-alternatives" },
      { label: "daily.dev alternatives", href: "/blog/daily-dev-alternatives" },
      { label: "TLDR and The Rundown AI alternatives", href: "/blog/tldr-newsletter-alternatives" },
      { label: "Trace vs Inoreader", href: "/compare/trace-vs-inoreader" },
      { label: "Trace vs Manual Reading", href: "/compare/trace-vs-manual-reading" },
      { label: "Trace vs Readwise Reader", href: "/compare/trace-vs-readwise-reader" },
      { label: "All Comparisons", href: "/compare" },
    ],
  },
  {
    title: "Use Cases",
    description: "How different roles use Trace to stay current.",
    links: [
      { label: "Trace for Founders", href: "/use-cases/for-founders" },
      { label: "Trace for Developers", href: "/use-cases/for-developers" },
      { label: "Trace for PMs", href: "/use-cases/for-pms" },
      { label: "Trace for Investors", href: "/use-cases/for-investors" },
      { label: "All Use Cases", href: "/use-cases" },
    ],
  },
  {
    title: "Solutions",
    description: "Fix specific workflow problems with Trace.",
    links: [
      { label: "Stop Information Overload", href: "/solutions/info-overload" },
      { label: "Build a Morning Briefing Habit", href: "/solutions/morning-briefing-workflow" },
      { label: "Track Trends Without Doomscrolling", href: "/solutions/trend-tracking-workflow" },
      { label: "All Solutions", href: "/solutions" },
    ],
  },
  {
    title: "Newsletter Reviews",
    description: "What popular tech newsletters cover, how often they arrive and what they cost.",
    links: [
      { label: "TLDR Review", href: "/newsletters/tldr-tech" },
      { label: "Morning Brew Review", href: "/newsletters/morning-brew-tech" },
      { label: "The Hustle Review", href: "/newsletters/the-hustle" },
      { label: "All Reviews", href: "/newsletters" },
    ],
  },
  {
    title: "Product",
    description: "How Trace works and where to start reading.",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Tools Directory", href: "/tools" },
      { label: "Open the feed", href: "/feed" },
    ],
  },
];

const sectionId = (title: string) => `rs-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

/** Three places to begin, picked from the sections below. */
const START_HERE = [
  {
    label: "How to stay updated with tech news",
    href: "/blog/how-to-stay-updated-with-tech-news",
    body: "Pick a few sources, one daily summary and a set time to read.",
  },
  {
    label: "The best way to keep up with AI news daily",
    href: "/blog/best-way-to-keep-up-with-ai-news-daily",
    body: "A ten-minute routine, with the popular AI newsletters and readers compared.",
  },
  {
    label: "Information overload solutions",
    href: "/blog/information-overload-solutions",
    body: "Seven practical ways to filter the noise and protect your focus.",
  },
];

export default function ResourcesHubPage() {
  return (
    <div className={`ed rs ${HOME_FONT_VARS}`}>
      <style>{EDITORIAL_CSS}</style>
      <style>{RESOURCES_CSS}</style>
      <PublicHeader />
      <main>
        <section className="wrap hero rs-hero" aria-labelledby="resources-title">
          <div>
            <span className="label">Resources</span>
            <h1 id="resources-title">Read less. Know <em>more.</em></h1>
            <p className="lede">
              Guides, comparisons and reviews for keeping up with tech without living in your tabs, sorted by what
              you’re trying to fix.
            </p>
          </div>
          <div className="rs-start">
            <h2 id="start-title" className="rs-start-title">New here? Start with these</h2>
            <ol>
              {START_HERE.map((item, index) => (
                <li key={item.href}>
                  <span className="rs-n" aria-hidden="true">{index + 1}</span>
                  <div>
                    <Link href={item.href} className="rs-start-link">{item.label}</Link>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wash" aria-label="All resources">
          <div className="wrap block rs-grid">
            {RESOURCE_SECTIONS.map((section) => (
              <section key={section.title} className="rs-section" aria-labelledby={sectionId(section.title)}>
                <h2 id={sectionId(section.title)}>{section.title}</h2>
                <p className="body">{section.description}</p>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("/feed") ? (
                        <a href={link.href}>{link.label}</a>
                      ) : (
                        <Link href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="wrap block rs-end" aria-labelledby="rs-end-title">
          <h2 id="rs-end-title">Or skip the reading list <em>entirely.</em></h2>
          <p className="lede">
            Trace reads over 100 sources every morning and sends the stories that matter in one five-minute email.
          </p>
          <div className="btns">
            <Link href="/brief" className="btn">Read today’s brief</Link>
            <Link href="/how-it-works" className="btn btn-soft">See how it works</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
