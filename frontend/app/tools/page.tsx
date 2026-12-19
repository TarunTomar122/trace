import type { Metadata } from "next";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";
import { DEFAULT_OPEN_GRAPH } from "@/lib/seo";
import { HOME_FONT_VARS } from "@/lib/home-fonts";
import { TRACE_PAGES_CSS } from "@/lib/trace-pages-css";

export const metadata: Metadata = {
  title: "Free Tools | Trace",
  description:
    "Free tools to help you read smarter. Preview your daily digest, summarize articles, and more.",
  alternates: { canonical: "https://www.yourtrace.online/tools" },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: "Free Tools | Trace",
    description: "Free tools to help you read smarter.",
    url: "https://www.yourtrace.online/tools",
    type: "website",
  },
};

const TOOLS = [
  {
    id: "digest-preview",
    title: "Daily Digest Preview",
    description:
      "Pick your interests and see exactly what your personalized daily digest would look like.",
    href: "/tools/digest-preview",
  },
];

// What the preview does, in the words of "Why these tools exist" below.
const PREVIEW_STEPS = [
  ["Choose a few interests", "The same interest choices as the main product."],
  ["Inspect the mix", "See how Trace groups related reporting into a shorter reading list."],
  ["Check the sources", "Original source links stay visible on every story."],
] as const;

export default function ToolsPage() {
  return (
    <>
      <PublicHeader />
      <div className={`tp ${HOME_FONT_VARS}`}>
        <style>{TRACE_PAGES_CSS}</style>
        <main>
          <header className="tp-wrap tp-hero">
            <p className="tp-label">Tools</p>
            <h1>Free tools to read <em>smarter</em></h1>
            <p className="tp-lede">
              Helpful utilities to improve how you consume content. No sign-up required.
            </p>
          </header>

          <div className="tp-wrap">
            {TOOLS.map((tool) => (
              <section key={tool.id} className="tp-feature" aria-labelledby={`${tool.id}-title`}>
                <div>
                  <h2 id={`${tool.id}-title`}>{tool.title}</h2>
                  <p>{tool.description}</p>
                  <Link href={tool.href} className="tp-button">Try it free</Link>
                </div>
                <div className="tp-mock" aria-hidden="true">
                  <span className="tp-chip">How it works</span>
                  {PREVIEW_STEPS.map(([title, text]) => (
                    <div key={title}>
                      <b>{title}</b>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <section className="tp-two" aria-labelledby="why-tools">
              <h2 id="why-tools">Why these tools <em>exist</em></h2>
              <div>
                <p>
                  A useful daily brief should be easy to evaluate before you create an account.
                  These tools let you choose a few interests, inspect the resulting mix, and see
                  how Trace groups related reporting into a shorter reading list. They are free,
                  require no sign-up, and keep the original source links visible so you can verify
                  context or continue reading whenever a story matters.
                </p>
                <p>
                  The preview uses the same interest choices and editorial structure as the main
                  product, so it is a practical sample rather than a generic mock-up. Use it before
                  deciding whether the full daily product fits your workflow.
                </p>
              </div>
            </section>

            <section className="tp-invite" aria-labelledby="tools-invite">
              <div>
                <h2 id="tools-invite">Want all of this daily?</h2>
                <p>Sign up for Trace and get personalized content delivered every morning.</p>
              </div>
              <Link href="/" className="tp-button">Get started</Link>
            </section>
          </div>
        </main>
      </div>
      <Footer variant="landing" />
    </>
  );
}
