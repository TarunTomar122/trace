/**
 * Loading skeleton for /feed: the reader's three columns (topics, the dated
 * edition, the Trace Daily rail) in quiet blocks at the real sizes, so the
 * page doesn't jump when it loads.
 */
export default function FeedSkeleton() {
  return (
    <div className="xsk">
      <style>{css}</style>
      <aside className="xsk-side" aria-hidden>
        <div className="xsk-brand"><span className="sk sk-word" /><span className="sk sk-logo" /></div>
        {[92, 78, 98, 84, 70, 88, 74].map((w, i) => (
          <div key={i} className="sk sk-nav" style={{ width: w }} />
        ))}
      </aside>
      <main className="xsk-main" aria-hidden>
        <div className="xsk-bar"><span className="sk sk-word" /><span className="sk sk-archive" /></div>
        <div className="xsk-edition">
          <div className="xsk-edition-text">
            <span className="sk sk-date" />
            <span className="sk sk-h1" />
          </div>
          <span className="sk sk-art" />
        </div>
        <div className="xsk-sort"><span className="sk sk-kicker" /><span className="sk sk-seg" /></div>
        <div className="sk sk-img" />
        <div className="xsk-copy">
          <div className="sk sk-title" />
          <div className="sk sk-title short" />
          <div className="sk sk-meta" />
        </div>
      </main>
      <aside className="xsk-right" aria-hidden>
        <span className="sk sk-railhead" />
        <span className="sk sk-row" />
        <span className="sk sk-row short" />
        <span className="sk sk-field" />
        <span className="sk sk-field" />
        {/* Sponsors and Tools from Trace: text rows, no thumbnails. */}
        <div className="xsk-index">
          {[0, 1, 2].map((i) => (
            <div key={i}><span className="sk sk-row" /><span className="sk sk-row short" /></div>
          ))}
        </div>
      </aside>
    </div>
  );
}

const css = `
.xsk {
  --line: #e5e5e5;
  background: #fff; min-height: 100vh;
  display: flex; justify-content: center;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
.xsk .sk {
  display: block; border-radius: 6px; background: #f3f4f8;
  animation: xsk-pulse 1.4s ease-in-out infinite;
}
@keyframes xsk-pulse { 50% { background: #e9ebf2; } }
@media (prefers-reduced-motion: reduce) { .xsk .sk { animation: none; } }
.xsk-side { width: 275px; flex-shrink: 0; padding: 22px 18px 12px 22px; }
.xsk-brand { display: flex; align-items: center; gap: 10px; padding: 0 0 30px; }
.xsk .sk-logo { width: 24px; height: 24px; border-radius: 6px; }
.xsk .sk-word { width: 86px; height: 28px; }
.xsk .sk-nav { height: 18px; margin: 0 0 28px; }
.xsk-main { width: 726px; max-width: 100%; border-left: 1px solid var(--line); border-right: 1px solid var(--line); padding-bottom: 40px; }
.xsk-bar { display: none; }
.xsk-edition { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 0 18px; padding: 20px 0 19px; border-bottom: 1px solid #202020; }
.xsk-edition-text { flex: 1; min-width: 0; }
.xsk .sk-date { width: 190px; height: 11px; margin-bottom: 12px; }
.xsk .sk-h1 { width: 260px; max-width: 100%; height: 48px; }
.xsk .sk-art { width: 43%; aspect-ratio: 1800 / 552; flex-shrink: 0; }
.xsk-sort { display: flex; align-items: center; justify-content: space-between; height: 64px; padding: 0 18px; }
.xsk .sk-kicker { width: 150px; height: 24px; }
.xsk .sk-seg { width: 140px; height: 34px; }
.xsk .sk-img { height: 340px; border-radius: 0; }
.xsk-copy { padding: 22px 18px 0; }
.xsk .sk-title { height: 34px; margin-bottom: 10px; }
.xsk .sk-title.short { width: 64%; }
.xsk .sk-meta { width: 200px; height: 13px; margin-top: 16px; }
.xsk-right { width: 330px; flex-shrink: 0; padding: 26px 8px 60px 24px; }
.xsk .sk-railhead { width: 230px; height: 28px; margin: 28px 0 14px; }
.xsk .sk-row { height: 13px; margin-bottom: 10px; }
.xsk .sk-row.short { width: 60%; }
.xsk .sk-field { height: 43px; margin-top: 8px; }
.xsk-index { margin-top: 28px; }
.xsk-index > div { padding: 12px 0; }
@media (min-width: 1101px) and (max-width: 1340px) {
  .xsk-side { width: 20%; }
  .xsk-main { width: 54%; }
  .xsk-right { width: 26%; padding: 24px 16px; }
}
@media (max-width: 1100px) {
  .xsk-side, .xsk-right { display: none; }
  .xsk-main { border-left: none; border-right: none; }
  .xsk-bar { display: flex; justify-content: space-between; align-items: center; padding: 11px 14px; border-bottom: 1px solid var(--line); }
  .xsk .sk-archive { width: 74px; height: 20px; }
  .xsk-edition { border-bottom: none; }
}
@media (max-width: 687px) {
  .xsk-edition { margin: 0 14px; padding: 16px 0; }
  .xsk .sk-date { width: 150px; margin-bottom: 8px; }
  .xsk .sk-h1 { width: 200px; height: 38px; }
  .xsk-sort { height: 56px; padding: 0 14px; }
  .xsk .sk-img { height: 200px; }
  .xsk-copy { padding: 18px 14px 0; }
  .xsk .sk-title { height: 28px; }
}
`;
