"use client";

import LandingDeliveryTime from '@/components/feed-v2/LandingDeliveryTime';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { consumePendingPostAuthIntent, getPostAuthDestination, useAuth } from "@/contexts/AuthContext";
import { getArticleImage } from "@/lib/fallback-images";
import { HOME_FONT_VARS } from "@/lib/home-fonts";
import { GITHUB_REPO_URL } from "@/lib/site-links";
import PublicHeader from "@/components/PublicHeader";
import Footer from "@/components/Footer";

// Interest options
const INTERESTS = [
  { id: "ai", label: "AI", keywords: ["ai", "gpt", "llm", "machine", "learning", "openai", "anthropic", "neural", "agent"] },
  { id: "tech", label: "Tech", keywords: ["tech", "software", "google", "apple", "microsoft", "meta", "amazon", "device", "platform"] },
  { id: "startups", label: "Startups", keywords: ["startup", "founder", "vc", "funding", "saas", "entrepreneur", "launch"] },
  { id: "markets", label: "Markets", keywords: ["business", "market", "earnings", "revenue", "stock", "deal", "acquisition"] },
  { id: "engineering", label: "Engineering", keywords: ["engineering", "code", "developer", "programming", "architecture", "system", "security", "cloud"] },
  { id: "product-design", label: "Product & Design", keywords: ["design", "ux", "ui", "figma", "interface", "user", "experience", "product"] },
  { id: "marketing", label: "Marketing", keywords: ["marketing", "growth", "seo", "ads", "distribution", "creator", "brand"] },
  { id: "fintech", label: "Fintech", keywords: ["finance", "crypto", "bitcoin", "bank", "payment", "trading", "fintech"] },
];

type TrendingItem = {
  id: string;
  title: string;
  url: string;
  summary: string;
  source: string;
  thumbnail?: string;
};

function hostOf(item: TrendingItem): string {
  try {
    return new URL(item.url).hostname.replace(/^www\./, "");
  } catch {
    return item.source || "";
  }
}

function DigestStory({ item }: { item: TrendingItem }) {
  return (
    <li className="dp-story">
      <a href={item.url} target="_blank" rel="noopener noreferrer">
        <span className="dp-story-copy">
          <span className="dp-source">{hostOf(item)}</span>
          <span className="dp-story-title">{item.title}</span>
          {item.summary ? <span className="dp-story-summary">{item.summary}</span> : null}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnails from any publisher */}
        <img src={getArticleImage(item.thumbnail, item.title)} alt="" loading="lazy" className="dp-thumb" />
      </a>
    </li>
  );
}

function DigestPreview({
  items,
  interests,
  matchCount,
}: {
  items: TrendingItem[];
  interests: string[];
  matchCount: number;
}) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const interestLabels = INTERESTS
    .filter((i) => interests.includes(i.id))
    .map((i) => i.label);

  return (
    <article className="dp-paper" aria-label="Sample morning email">
      <header className="dp-mast">
        <p className="dp-mast-name">Trace Daily</p>
        <p className="dp-mast-date">{today}</p>
        {interestLabels.length ? (
          <ul className="dp-tags" aria-label="Your topics">
            {interestLabels.map((label) => <li key={label}>{label}</li>)}
          </ul>
        ) : null}
      </header>
      {items.length ? (
        <>
          <p className="dp-count">
            {interests.length && matchCount
              ? `${matchCount} matched your topics${matchCount < items.length ? `, plus ${items.length - matchCount} trending` : ""}`
              : `${items.length} ${items.length === 1 ? "story" : "stories"} trending today`}
          </p>
          <ol className="dp-stories">
            {items.map((item, i) => <DigestStory key={item.id || i} item={item} />)}
          </ol>
        </>
      ) : (
        <p className="dp-empty" role="status">Today&apos;s stories didn&apos;t load. Refresh the page or try again in a minute.</p>
      )}
      <p className="dp-paper-note">This is a preview built from today&apos;s trending stories.</p>
    </article>
  );
}

export default function DigestPreviewPage() {
  const router = useRouter();
  const { user, profile, profileResolved, signInWithGoogle } = useAuth();
  const [step, setStep] = useState<"select" | "preview">("select");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [allItems, setAllItems] = useState<TrendingItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch trending on mount
  useEffect(() => {
    async function fetchTrending() {
      try {
        const res = await fetch("/api/public/trending");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.items)) {
            setAllItems(data.items);
          }
        }
      } catch (err) {
        console.error("Failed to fetch trending:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTrending();
  }, []);

  useEffect(() => {
    if (!user || !profileResolved) return;
    const pendingIntent = consumePendingPostAuthIntent();
    if (!pendingIntent) return;
    router.push(getPostAuthDestination(profile, pendingIntent));
  }, [user, profileResolved, profile, router]);

  const handleSignIn = async () => {
    const result = await signInWithGoogle('read');
    if (result.status === 'success') {
      router.push(getPostAuthDestination(result.profile, result.intent));
    }
  };

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Filter items based on selected interests
  const { filteredItems, matchCount } = (() => {
    if (selectedInterests.length === 0) return { filteredItems: allItems.slice(0, 6), matchCount: 0 };

    const selectedKeywords = INTERESTS
      .filter((i) => selectedInterests.includes(i.id))
      .flatMap((i) => i.keywords);

    const matched = allItems.filter((item) => {
      const titleLower = item.title.toLowerCase();
      const summaryLower = (item.summary || "").toLowerCase();
      return selectedKeywords.some(
        (kw) => titleLower.includes(kw) || summaryLower.includes(kw)
      );
    });

    // If not enough matches, fill with remaining items
    if (matched.length < 4) {
      const remaining = allItems.filter((item) => !matched.includes(item));
      return { filteredItems: [...matched, ...remaining].slice(0, 6), matchCount: matched.length };
    }

    return { filteredItems: matched.slice(0, 6), matchCount: Math.min(matched.length, 6) };
  })();

  return (
    <div className={`dp ${HOME_FONT_VARS}`}>
      <style>{css}</style>
      <PublicHeader />

      <main className="dp-main">
        {step === "select" ? (
          <section className="dp-select">
            <p className="dp-label">Digest preview</p>
            <h1 className="dp-title">What do you want to <em>read</em> about?</h1>
            <p className="dp-sub">Pick a few topics and see what a morning email from Trace could look like today.</p>

            <div className="dp-chips" role="group" aria-label="Topics">
              {INTERESTS.map((interest) => (
                <button
                  key={interest.id}
                  type="button"
                  className="dp-chip"
                  aria-pressed={selectedInterests.includes(interest.id)}
                  onClick={() => toggleInterest(interest.id)}
                >
                  {interest.label}
                </button>
              ))}
            </div>

            <button type="button" className="dp-primary" onClick={() => setStep("preview")} disabled={loading}>
              {loading ? "Loading today’s stories…" : "Show my digest"}
            </button>
            <p className="dp-hint" aria-live="polite">
              {selectedInterests.length === 0
                ? "No topics picked: you'll see what's trending today."
                : `${selectedInterests.length} topic${selectedInterests.length > 1 ? "s" : ""} picked`}
            </p>
          </section>
        ) : (
          <section className="dp-result">
            <button type="button" className="dp-back" onClick={() => setStep("select")}>
              Change topics
            </button>

            <div className="dp-grid">
              <DigestPreview matchCount={matchCount} items={filteredItems} interests={selectedInterests} />

              <aside className="dp-cta">
                <h2>Make Trace yours</h2>
                <p>Trace is free. The optional daily email brings the day&apos;s top stories with short summaries and the original sources, around <LandingDeliveryTime />.</p>
                <ul>
                  <li>Choose 5, 10 or 15 stories</li>
                  <li>Pick the topics you care about</li>
                  <li>Unsubscribe any time</li>
                </ul>
                {user ? (
                  <Link href="/brief/customize" className="dp-primary">Customize your brief</Link>
                ) : (
                  <button type="button" className="dp-primary" onClick={() => void handleSignIn()}>
                    Sign in with Google
                  </button>
                )}
                <p className="dp-fine">
                  Free for everyone.{GITHUB_REPO_URL ? <> <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">Source on GitHub</a>.</> : null}
                </p>
              </aside>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

/** Scoped to `.dp`; tokens and type follow lib/trace-landing-css.ts. */
const css = `
.dp{--ink:#121317;--blue:#1636c8;--blue-deep:#0d258f;--dim:#535663;--faint:#676976;--line:#d9dbe2;--pale:#f3f5ff;--tint:#ecf0ff;--serif:var(--font-hp-serif),Georgia,serif;
  min-height:100vh;background:#fff;color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;overflow-x:clip}
:where(.dp) *{box-sizing:border-box}
:where(.dp-main) button{appearance:none;border:0;background:none;padding:0;font:inherit;color:inherit;cursor:pointer;min-width:0}
.dp-main :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px}
:where(.dp-main) :is(h1,h2,p,ul,ol){margin:0}
.dp-main{width:91%;max-width:1080px;margin-inline:auto;padding-block:clamp(36px,6vw,88px) clamp(56px,8vw,112px)}
.dp-select{max-width:640px;margin-inline:auto;text-align:center}
.dp-label{font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue);margin-bottom:12px}
.dp-title{font:500 clamp(40px,6.4vw,72px)/1.04 var(--serif);letter-spacing:-.022em;text-wrap:balance;overflow-wrap:anywhere}
.dp-title em{font-family:'Times New Roman',serif;font-style:italic;font-weight:400;color:var(--blue);letter-spacing:-.05em;margin-right:.08em}
.dp-sub{max-width:480px;margin:18px auto 32px;font-size:clamp(17px,1.4vw,20px);line-height:1.5;color:var(--dim);text-wrap:balance}
.dp-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:32px}
.dp-chip{min-height:44px;padding:0 18px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line);font-size:15px;font-weight:500}
.dp-chip:hover{box-shadow:inset 0 0 0 1.5px #a9b4e6}
.dp-chip[aria-pressed=true]{background:var(--tint);box-shadow:inset 0 0 0 1.5px var(--blue);color:var(--blue);font-weight:600}
.dp-primary{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:10px;background:var(--blue);color:#fff;font-size:16px;font-weight:600}
.dp-primary:hover{background:var(--blue-deep)}
.dp-primary:disabled{opacity:.6;cursor:default}
.dp-primary:disabled:hover{background:var(--blue)}
.dp-hint{margin-top:12px;font-size:14px;color:var(--faint)}
.dp-back{display:inline-flex;align-items:center;min-height:44px;margin-bottom:12px;color:var(--blue);font-size:15px;font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.dp-back:hover{color:var(--blue-deep)}
.dp-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:clamp(28px,4vw,56px);align-items:start}
.dp-paper{background:#fff;box-shadow:0 14px 42px #10163b14,0 0 0 1px #10163b0a;padding:clamp(22px,3.4vw,44px)}
.dp-mast{padding-bottom:20px;margin-bottom:8px}
.dp-mast-name{font:700 clamp(30px,3vw,40px)/1 var(--serif);letter-spacing:-.03em}
.dp-mast-date{margin-top:8px;font-size:14px;color:var(--dim)}
.dp-tags{list-style:none;padding:0;margin-top:14px;display:flex;flex-wrap:wrap;gap:6px}
.dp-tags li{padding:3px 10px;border-radius:999px;background:var(--pale);color:var(--blue);font-size:13px;font-weight:600}
.dp-count{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--faint);margin-bottom:4px}
.dp-stories{list-style:none;padding:0}
.dp-story a{display:flex;gap:18px;align-items:flex-start;padding:18px 0;color:inherit;text-decoration:none}
.dp-story+.dp-story a{box-shadow:inset 0 1px 0 #eceef3}
.dp-story-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.dp-source{font-size:13px;font-weight:600;color:var(--blue);overflow-wrap:anywhere}
.dp-story-title{font:500 clamp(20px,1.8vw,24px)/1.18 var(--serif);letter-spacing:-.012em;text-wrap:pretty;overflow-wrap:anywhere}
.dp-story a:hover .dp-story-title{color:var(--blue)}
.dp-story-summary{font-size:15px;line-height:1.55;color:var(--dim);text-wrap:pretty;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.dp-thumb{flex:none;width:88px;height:88px;object-fit:cover;border-radius:8px;background:var(--pale)}
.dp-empty{padding:24px 0;font-size:15px;color:var(--dim)}
.dp-paper-note{margin-top:14px;font-size:13px;color:var(--faint)}
.dp-cta{position:sticky;top:96px;background:var(--pale);border-radius:14px;padding:28px 26px}
.dp-cta h2{font:500 clamp(28px,2.4vw,34px)/1.08 var(--serif);letter-spacing:-.02em;text-wrap:balance}
.dp-cta>p:not(.dp-fine){margin:12px 0 16px;font-size:15px;line-height:1.55;color:var(--dim)}
.dp-cta ul{list-style:none;padding:0;margin-bottom:22px;display:grid;gap:8px;font-size:15px}
.dp-cta li{padding-left:18px;position:relative}
.dp-cta li:before{content:'';position:absolute;left:2px;top:.6em;width:6px;height:6px;border-radius:50%;background:var(--blue)}
.dp-cta .dp-primary{width:100%}
.dp-fine{margin-top:14px;font-size:13px;color:var(--faint);text-align:center}
.dp-fine a{color:var(--dim);text-decoration:underline;text-underline-offset:2px}
.dp-fine a:hover{color:var(--blue)}
@media(max-width:900px){
.dp-grid{grid-template-columns:minmax(0,1fr)}
.dp-cta{position:static}
}
@media(max-width:540px){
.dp-main{width:auto;margin-inline:16px}
.dp-sub{font-size:17px;margin:14px auto 26px}
.dp-chips{margin-bottom:26px}
.dp-select .dp-primary{width:100%}
.dp-paper{margin-inline:-6px;padding:22px 18px}
.dp-story a{gap:14px;padding:16px 0}
.dp-thumb{width:64px;height:64px}
.dp-story-title{font-size:19px}
.dp-story-summary{font-size:14.5px}
.dp-cta{padding:24px 20px}
}
@media(max-width:360px){
.dp-title{font-size:36px}
.dp-chip{padding:0 15px;font-size:14.5px}
.dp-thumb{display:none}
}
`;
