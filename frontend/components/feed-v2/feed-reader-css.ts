import { retentionCss } from './retention/RetentionPanels';

/**
 * The reader (/feed, /story/[id]): left topics and account, centre stories under the dated
 * "Today in tech" masthead, right rail with Trace Daily (guests), sponsors and Tools from Trace, phone
 * bottom nav. The base rules come first; the edition layer at the end sets the illustrated
 * masthead, the story-of-the-day line and the rail.
 *
 * Every rule is scoped to `.xw`, FeedApp's root, which also carries
 * HOME_FONT_VARS (--font-hp-serif).
 */
export const FEED_READER_CSS = `
.xw {
  --bg: #ffffff;
  --ink: #0a0a0a;
  --text: #0a0a0a;
  --text-2: #323232;
  --text-3: #767676;
  --line: #e5e5e5;
  --hover: #f7f7f8;
  --blue: #1634cc;
  --blue-hover: #102798;
  --lav: #edeffd;
  --green: #00ba7c;
  --pink: #cd149d;
  --highlight: #ffef5f;
  --serif: var(--font-hp-serif), "Times New Roman", serif;
  --t-quick: 150ms;
  --t-fast: 250ms;
  --t-slow: 400ms;
  --t-very-slow: 500ms;
  --ease-smooth-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-bounce: cubic-bezier(0.34, 1.36, 0.64, 1);
  --blur-small: 2px;
  background: var(--bg);
  color: var(--text);
  height: 100vh; overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
  font-size: 15px; line-height: 20px;
  display: flex; justify-content: center;
}

/* mobile bottom nav */
.xw .bottom-nav { display: none; }
.xw .cat-strip { display: none; }
@media (max-width: 1100px) {
  .xw .bottom-nav {
    display: flex; position: fixed; bottom: 0; left: 0; right: 0; z-index: 300;
    min-height: 52px; background: rgba(255,255,255,0.92); backdrop-filter: blur(12px);
    border-top: 1px solid var(--line);
    justify-content: space-around; align-items: center;
    padding: 8px 0 calc(16px + env(safe-area-inset-bottom));
  }
  .xw .bn-item {
    display: flex; flex-direction: column; align-items: center; gap: 2px;
    border: none; background: transparent; cursor: pointer;
    color: var(--text-3); font-size: 10px; font-weight: 600; padding: 4px 12px;
  }
  .xw .bn-item.on { color: var(--text); }
  .xw .feed { padding-bottom: 104px; }
  .xw .cat-strip {
    display: block;
    position: sticky; top: 0; z-index: 40;
    border-bottom: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  }
  .xw .cat-strip-track {
    display: flex; gap: 8px; overflow-x: auto; padding: 10px 14px;
    scrollbar-width: none;
  }
  .xw .cat-strip-track::-webkit-scrollbar { display: none; }
  .xw .cat-chip {
    white-space: nowrap; padding: 8px 14px; border-radius: 4px;
    border: 1px solid var(--line); background: var(--bg); color: var(--text);
    font-size: 13.5px; font-weight: 600; font-family: inherit; cursor: pointer;
  }
  .xw .cat-chip.on { background: var(--lav); border-color: var(--lav); color: var(--blue); font-weight: 700; }
}
@media (max-width: 687px) {
  .xw .main { width: 100%; max-width: 100%; border-left: none; border-right: none; }
  .xw .post { padding: 16px 14px 10px; }
  .xw .post-title { font-size: 22px; }
  .xw .post-thumb { width: 104px; height: 104px; flex-basis: 104px; border-radius: 8px; }
  .xw .post-dek { font-size: 14px; -webkit-line-clamp: 2; }
  .xw .headline-title { font-size: 22px; }
  .xw .headline { margin: 8px 8px 14px; }
  .xw .feed { padding-bottom: 104px; }
  .xw .detail { padding-bottom: calc(120px + env(safe-area-inset-bottom)); }
  .xw .head { padding: 0 14px; }
  .xw .detail-body { margin: 10px 14px 4px; }
  .xw .detail-title { margin: 8px 14px 4px; font-size: 27px; }
  .xw .detail-img { width: calc(100% - 28px); margin: 10px 14px 4px; }
  .xw .detail-actions { padding: 2px 14px; }
  .xw .detail-link { margin: 14px; }
  .xw .detail-byline { padding: 14px 14px 0; }
  .xw .detail-img-below { margin: 14px 14px 8px; width: calc(100% - 28px); }
}

/* left sidebar */
.xw aside.side { width: 275px; flex-shrink: 0; height: 100vh; }
@media (max-width: 1100px) { .xw aside.side { display: none; } }
.xw .side-inner {
  position: sticky; top: 0; height: 100vh; overflow-y: auto;
  scrollbar-width: none; padding: 8px; display: flex; flex-direction: column;
}
.xw .side-inner::-webkit-scrollbar { display: none; }
.xw .brand { display: flex; align-items: center; gap: 10px; padding: 10px 12px 14px; color: inherit; text-decoration: none; }
.xw button.brand { width: 100%; background: transparent; border: none; cursor: pointer; font: inherit; text-align: left; border-radius: 6px; }
.xw button.brand:hover { background: var(--hover); }
.xw .brand-logo { height: 30px; width: auto; }
.xw .wordmark { font-family: var(--serif); font-size: 30px; font-weight: 700; line-height: 1; letter-spacing: -0.005em; }
.xw .nav { display: flex; flex-direction: column; gap: 2px; }
.xw .nav-item {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 12px 18px; border-radius: 6px; border: none; background: transparent;
  font-size: 19px; font-weight: 400; color: var(--text); cursor: pointer; text-align: left;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.xw .nav-item:hover { background-color: var(--hover); }
.xw .nav-item.active { font-weight: 700; background-color: var(--lav); color: var(--blue); }
.xw .nav-item.active .nav-count { background: #fff; color: var(--blue); }
.xw .nav-with-ic { display: inline-flex; align-items: center; gap: 18px; }
.xw .nav-count {
  font-size: 12px; font-weight: 500; color: var(--text-2); background: var(--hover);
  padding: 2px 8px; border-radius: 4px; font-variant-numeric: tabular-nums;
}
.xw .nav-div { height: 1px; background: var(--line); margin: 10px 12px; }
.xw .nav-group-label { padding: 12px 18px 4px; font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-3); }
.xw .side-foot { padding: 20px 18px; font-size: 13px; line-height: 16px; color: var(--text-3); }
.xw .side-spacer { flex: 1; min-height: 24px; }
.xw .account { padding: 4px 0 10px; }
.xw .account-row {
  display: flex; align-items: center; gap: 12px; width: 100%;
  padding: 10px 14px; border-radius: 6px; border: none; background: transparent;
  cursor: pointer; color: var(--text); text-align: left; transition: background-color 0.2s ease;
}
.xw .account-row:hover { background: var(--hover); }
.xw .acct-avatar { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
.xw .acct-fallback {
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--ink); color: #fff; font-weight: 700; font-size: 16px;
}
.xw .acct-main { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.xw .acct-main b { font-size: 15px; font-weight: 700; }
.xw .acct-main span { font-size: 12.5px; color: var(--text-3); }
.xw .signin-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  width: 100%; height: 44px; border-radius: 4px; border: none;
  background: var(--blue); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer;
  transition: background-color 0.2s ease;
}
.xw .signin-btn:hover { background: var(--blue-hover); }
.xw .avatar-actions { display: flex; flex-direction: row; align-items: center; gap: 10px; }

/* center rail */
.xw .main {
  width: 726px; max-width: 726px; flex-shrink: 0; height: 100vh;
  overflow-y: auto; scrollbar-width: none; -ms-overflow-style: none;
  border-left: 1px solid var(--line); border-right: 1px solid var(--line);
}
.xw .main::-webkit-scrollbar { display: none; }
.xw .right-space { flex: 1; max-width: 220px; }
@media (max-width: 1340px) { .xw .right-space { display: none; } }
@media (max-width: 1100px) { .xw .main { border-left: none; border-right: none; width: 100%; max-width: 100%; } }

.xw .head {
  display: flex; align-items: center; gap: 20px;
  padding: 0 16px; height: 53px; flex-shrink: 0;
  border-bottom: 1px solid var(--line);
}
.xw .head-title { margin: 0; font-family: var(--serif); font-size: 26px; font-weight: 500; line-height: 1.05; letter-spacing: -0.005em; }
.xw .head-sub { margin: 0; font-size: 12.5px; color: var(--text-3); }
.xw .head-meta { font-size: 13px; color: var(--text-3); margin-left: auto; }
.xw .sort-seg {
  position: relative;
  display: inline-flex; align-items: center; gap: 2px;
  border: 1px solid var(--line); border-radius: 6px; padding: 2px;
  background: var(--hover); white-space: nowrap;
}
 .xw .sort-pill {
  position: absolute; top: 2px; left: 0; height: calc(100% - 4px);
  border-radius: 4px; background: var(--lav);
  box-shadow: none;
  z-index: 0; pointer-events: none;
  transition: transform var(--t-fast) var(--ease-smooth-out), width var(--t-fast) var(--ease-smooth-out);
  will-change: transform;
}
.xw .sort-opt {
  position: relative; z-index: 1;
  display: inline-flex; align-items: center; gap: 4px;
  border: none; background: transparent; color: var(--text-2);
  font-size: 12.5px; font-weight: 700; font-family: inherit;
  border-radius: 4px; padding: 5px 10px; cursor: pointer;
  transition: color var(--t-quick) ease;
}
.xw .sort-opt.on { background: transparent; color: var(--blue); box-shadow: none; }
.xw .head-spacer { width: 34px; }
 .xw .back {
  width: 44px; height: 44px; border-radius: 6px; border: none;
  background: transparent; color: var(--text); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background-color 0.2s ease; margin-left: -8px;
}
.xw .back:hover { background-color: var(--hover); }

@media (max-width: 687px) {
  .xw .act-ic { width: 44px; height: 44px; }
  .xw .toast { bottom: 72px; }
  .xw .post { padding: 16px 14px 10px; }
  .xw .headline-head { padding: 14px 14px 8px; }
  .xw .headline-title { font-size: 22px; }
  .xw .post-title { font-size: 22px; }
  .xw .feed { padding-bottom: 104px; }
  .xw .detail { padding-bottom: calc(120px + env(safe-area-inset-bottom)); }
  .xw .head { padding: 0 14px; }
  .xw .detail-body { margin: 10px 14px 4px; }
  .xw .detail-title { margin: 8px 14px 4px; font-size: 27px; }
  .xw .detail-img { width: calc(100% - 28px); margin: 10px 14px 4px; }
  .xw .detail-sources { margin: 0 14px 4px; }
  .xw .detail-actions { padding: 2px 14px; }
  .xw .detail-link { margin: 14px; }
  .xw .detail-byline { padding: 14px 14px 0; }
  .xw .detail-img-below { margin: 14px 14px 8px; width: calc(100% - 28px); }
  .xw .older-sep { margin: 20px 14px 2px; }
  .xw .load-older { width: 100%; margin: 0; padding: 16px 14px; }
}

/* post card */
.xw .post {
  padding: 18px 18px 10px;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.xw .post:hover { background-color: var(--hover); }
.xw .post:focus-visible { outline: 2px solid var(--blue); outline-offset: -2px; }
.xw .headline {
  margin: 10px 12px 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  background: var(--hover);
  box-shadow: none;
}
.xw .headline.tone-0 { background: #f1fbfd; border-color: #c3eff9; }
.xw .headline.tone-1 { background: #fefdeb; border-color: #f4ea9c; }
.xw .headline.tone-2 { background: #f0fde8; border-color: #c6eeac; }
.xw .headline.tone-3 { background: #fef4fb; border-color: #f6cbe9; }
.xw .headline-head {
  padding: 14px 14px 10px;
}
.xw .headline-title {
  margin: 0;
  font-family: var(--serif); font-size: 24px; font-weight: 500; letter-spacing: -0.005em;
  line-height: 1.12; color: var(--text);
}
.xw .headline-stories { padding: 0 0 6px; }
.xw .headline .post { border-bottom: none; background: transparent; padding: 12px 12px 10px; }
.xw .headline .post + .post { border-top: 1px solid rgba(10, 10, 10, 0.08); }
.xw .headline .post:hover { background: rgba(255, 255, 255, 0.6); }
.xw .headline-related .post-title { font-size: 16px; font-weight: 650; }
.xw .post-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 6px; margin-bottom: 6px; }
.xw .post-src { font-size: 13px; font-weight: 700; color: var(--text-2); white-space: nowrap; }
.xw .post-time { font-size: 13px; color: var(--text-3); white-space: nowrap; }
.xw .post-spacer { flex: 1; }
.xw .post-rank { font-size: 13px; font-weight: 500; color: var(--text-3); font-variant-numeric: tabular-nums; }
.xw .post-group { font-size: 13px; color: var(--text-3); white-space: nowrap; }
.xw .detail-coverage { margin: 16px 18px 4px; }
.xw .detail-more { margin-top: 18px; border-top: 1px solid var(--line); }
.xw .detail-more-title { margin: 0; padding: 18px 18px 6px; font-family: var(--serif); font-size: 28px; font-weight: 500; line-height: 1.05; letter-spacing: -0.005em; }
.xw .detail-coverage .section-label { margin: 0 0 4px; }
.xw .coverage-list { margin: 0; padding: 0; list-style: none; }
.xw .coverage-list li { position: relative; padding: 10px 0 10px 20px; border-bottom: 1px solid var(--line); }
.xw .coverage-list li:last-child { border-bottom: none; }
.xw .coverage-list li::before { content: ''; position: absolute; left: 2px; top: 16px; width: 7px; height: 7px; border-radius: 50%; background: var(--blue); }
.xw .coverage-list li::after { content: ''; position: absolute; left: 5px; top: 27px; bottom: -2px; width: 1px; background: var(--line); }
.xw .coverage-list li:last-child::after { display: none; }
.xw .coverage-row { display: flex; gap: 10px; align-items: flex-start; text-decoration: none; color: inherit; }
.xw .coverage-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.xw .coverage-title { font-size: 14.5px; font-weight: 600; line-height: 20px; letter-spacing: -0.01em; }
.xw .coverage-row:hover .coverage-title { color: var(--blue); }
.xw .coverage-meta { font-size: 12.5px; color: var(--text-3); }
.xw .post-link { color: inherit; text-decoration: none; }
.xw .post-link:hover { text-decoration: underline; text-decoration-color: var(--text-3); text-underline-offset: 3px; }
.xw .post-desc { margin: 6px 0 0; font-size: 15px; line-height: 22px; color: var(--text); overflow-wrap: break-word; }
.xw .tools-carousel-wrap { display: none; }
@media (max-width: 687px) {
  .xw .tools-carousel-wrap { display: block; border-bottom: 1px solid var(--line); padding: 18px 0 14px; background: var(--bg); }
  .xw .tools-carousel-title { display: flex; align-items: baseline; justify-content: space-between; font-family: var(--serif); font-size: 24px; font-weight: 500; line-height: 1.05; letter-spacing: -0.005em; padding: 0 14px 10px; }
  .xw .tools-carousel { overflow-x: auto; padding: 2px 14px 6px; scrollbar-width: none; }
  .xw .tools-carousel::-webkit-scrollbar { display: none; }
  .xw .tools-track { display: flex; width: max-content; }
  .xw .tools-group { display: flex; gap: 10px; padding-right: 10px; }
  .xw .tool-card {
    min-width: 218px; max-width: 218px;
    border: 1px solid var(--line); border-radius: 8px; background: #fff;
    padding: 12px; display: flex; flex-direction: column; gap: 6px;
    text-decoration: none; color: inherit;
  }
  .xw .tool-card-top { display: flex; align-items: center; gap: 6px; }
  .xw .tool-card-title { font-size: 14px; font-weight: 700; line-height: 18px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .xw .tool-card-sub { font-size: 12.5px; line-height: 17px; color: var(--text-2); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .xw .tool-card-meta { display: none; }
}
.xw .post-title { margin: 0 0 8px; font-family: var(--serif); font-size: 26px; font-weight: 500; line-height: 1.1; letter-spacing: -0.005em; }
.xw .post-dek {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; margin: 0 0 10px;
  font-size: 15px; line-height: 1.45; color: var(--text-2);
}
/* Discussion cards (Top articles): the description is the story, so let
   it run instead of cutting it at two lines. */
.xw .post-dek.full { display: block; -webkit-line-clamp: unset; overflow: visible; }
.xw .post-row { display: flex; flex-direction: row; align-items: flex-start; gap: 16px; }
.xw .post-copy { flex: 1; min-width: 0; }
.xw .post-thumb {
  flex: 0 0 140px; width: 140px; height: 140px; object-fit: cover;
  object-position: center 30%;
  border-radius: 8px; display: block; background: var(--hover);
  box-shadow: 0 0 0 1px rgba(10, 10, 10, 0.06);
}
.xw .post-thumb-sm { flex-basis: 56px; width: 56px; height: 56px; border-radius: 10px; box-shadow: none; }
.xw .post-img {
  width: 100%; aspect-ratio: 16 / 10; max-height: 510px; object-fit: cover;
  border-radius: 10px; margin: 10px 0 6px; display: block;
  background: var(--hover);
}
.xw .post-img[data-status='loading'],
.xw .post-thumb[data-status='loading'],
.xw .headline-shot[data-status='loading'],
.xw .detail-img[data-status='loading'] {
  background: linear-gradient(100deg, var(--hover) 40%, #eeeef0 50%, var(--hover) 60%);
  background-size: 200% 100%;
  animation: img-shimmer 1.2s linear infinite;
}
.xw .post-img[data-status='ok'],
.xw .post-thumb[data-status='ok'],
.xw .headline-shot[data-status='ok'],
.xw .detail-img[data-status='ok'] { animation: img-in 260ms var(--ease-smooth-out); }
@keyframes img-shimmer { to { background-position: -200% 0; } }
@keyframes img-in { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .xw .post-img, .xw .post-thumb, .xw .headline-shot, .xw .detail-img { animation: none !important; }
}
.xw .post-sources { margin: 8px 0 0; font-size: 13px; line-height: 16px; color: var(--text-3); }
.xw .post-sum { margin: 6px 0 0; font-size: 14px; line-height: 20px; color: var(--text-2); }
@media (min-width: 688px) { .xw .feed { padding-bottom: 96px; } }

/* favicon stack */
.xw .stack { display: inline-flex; align-items: center; }
.xw .fav {
  width: 20px; height: 20px; border-radius: 50%;
  background: #fff; border: 2px solid #fff;
  box-shadow: 0 0 0 1px var(--line);
  object-fit: contain;
}
.xw .fav + .fav { margin-left: -8px; }
.xw .stack .fav { transition: transform var(--t-fast) var(--ease-smooth-out); }
.xw .stack:hover .fav { transform: translateY(-3px); }
.xw .stack:hover .fav:hover { transform: translateY(-5px) scale(1.12); position: relative; z-index: 2; }
.xw .act-mark[data-burst="true"] .act-ic { animation: t-like-pop 420ms var(--ease-bounce); }
@keyframes t-like-pop {
  0% { transform: scale(1); }
  30% { transform: scale(0.8); }
  65% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
.xw .nav-count { animation: t-count-pop 280ms var(--ease-smooth-out); }
@keyframes t-count-pop { from { transform: scale(0.7); opacity: 0.4; } to { transform: scale(1); opacity: 1; } }

/* actions */
.xw .actions { display: flex; justify-content: flex-end; gap: 4px; max-width: 100%; margin-top: 2px; }
.xw .act {
  display: inline-flex; align-items: center; gap: 2px;
  border: none; background: transparent; cursor: pointer;
  color: var(--text-3); font-size: 13px; padding: 0;
}
.xw .act-ic {
  width: 40px; height: 40px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.xw .act-mark:hover .act-ic, .xw .act-share:hover .act-ic { background-color: var(--lav); color: var(--blue); }
.xw .act-mark.on .act-ic { color: var(--blue); }

/* detail view */
@media (min-width: 688px) { .xw .detail { padding-bottom: 48px; } }
/* Whatever ends the story view clears the fixed bottom nav (<=1100px): the story
   itself, or "Keep reading" after it. */
@media (max-width: 1100px) { .xw .detail { padding-bottom: calc(104px + env(safe-area-inset-bottom)); } }
.xw .detail:has(+ .detail-more) { padding-bottom: 0; }
.xw .detail-more { padding-bottom: 48px; }
@media (max-width: 1100px) { .xw .detail-more { padding-bottom: calc(104px + env(safe-area-inset-bottom)); } }
.xw .detail-byline { display: flex; align-items: center; gap: 8px; padding: 16px 18px 0; }
.xw .detail-src { font-size: 15px; font-weight: 700; }
.xw .detail-title { margin: 10px 18px 4px; font-family: var(--serif); font-size: 32px; font-weight: 500; line-height: 1.08; letter-spacing: -0.005em; }
.xw .detail-img { width: calc(100% - 36px); max-height: 510px; object-fit: cover; border-radius: 10px; margin: 12px 18px 4px; }
.xw .detail-sources { margin: 0 18px 4px; font-size: 13px; line-height: 16px; color: var(--text-3); }
.xw .detail-body { margin: 12px 18px 4px; font-size: 16px; line-height: 25px; color: var(--text); }
.xw .detail-take { margin: 14px 18px 4px; padding-left: 12px; border-left: 3px solid #ffef5f; font-size: 15px; line-height: 23px; color: var(--text); }
.xw .detail-img-below { margin: 16px 18px 8px; }
.xw .detail-actions { padding: 2px 18px; border-bottom: 1px solid var(--line); }
.xw .detail-actions .actions { max-width: 100%; justify-content: flex-end; gap: 16px; padding: 4px 0; }
.xw .detail-link {
  display: inline-block; margin: 16px 18px;
  font-size: 15px; font-weight: 700; color: var(--blue); text-decoration: none;
}
.xw .detail-link:hover { text-decoration: underline; text-underline-offset: 3px; }


/* signal — plain text */
.xw .signal { font-size: 12.5px; font-weight: 600; color: var(--text-2); font-variant-numeric: tabular-nums; white-space: nowrap; }

/* right rail */
.xw .right { width: 330px; flex-shrink: 0; height: 100vh; overflow-y: auto; scrollbar-width: none; padding: 8px 16px 3rem 8px; }
.xw .right::-webkit-scrollbar { display: none; }
/* side 275 + main 726 + rail 330 = 1331px: below that the rail would overflow */
@media (max-width: 1340px) { .xw .right { display: none; } }
.xw .rail { background: var(--bg); border-radius: 12px; padding: 0; border: 1px solid var(--line); overflow: hidden; }
.xw .rail-items { display: flex; flex-direction: column; }
.xw .pulse-row {
  display: grid; grid-template-columns: 20px minmax(0, 1fr); column-gap: 10px; row-gap: 3px;
  align-items: flex-start; text-align: left;
  padding: 12px 16px; border: none; background: transparent;
  cursor: pointer; color: inherit; width: 100%;
  transition: background-color 0.2s ease;
}
.xw .pulse-row .pulse-title { grid-column: 2; min-width: 0; }
.xw .pulse-row .rail-sub { grid-column: 1 / -1; }
.xw .sponsored-tool-row {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px 12px;
  padding: 12px 16px; border: 0; border-bottom: 1px solid var(--line);
  background: transparent; text-decoration: none; color: inherit; box-sizing: border-box;
  transition: background-color 0.15s ease;
}
.xw .sponsored-tool-row--feed { display: none !important; }
@media (max-width: 1340px) { .xw .sponsored-tool-row--feed { display: grid !important; } }
.xw .sponsored-tool-row--feed { border-top: 1px solid var(--line); }
.xw .tools-sponsor-wrap { padding: 0; }
.xw .tools-sponsor-wrap .sponsored-tool-row { width: 100%; box-sizing: border-box; }
.xw .sponsored-tool-row:focus-visible { outline: 2px solid var(--blue); outline-offset: -2px; }
.xw .sponsored-tool-row .sponsor-label { grid-column: 1 / -1; }
.xw .sponsored-tool-heading { display: flex; align-items: center; gap: 8px; min-width: 0; }
.xw .sponsored-tool-row .sponsor-desc { grid-column: 1 / -1; }
.xw .sponsored-tool-row .sponsor-visit { grid-column: 1 / -1; }
.xw .sponsor-label { color: var(--text-3); font-size: 9.5px; font-weight: 700; line-height: 12px; letter-spacing: 0.055em; text-transform: uppercase; }
.xw .sponsor-title { min-width: 0; overflow: hidden; color: var(--text); font-size: 15px; font-weight: 650; line-height: 20px; letter-spacing: -0.01em; text-overflow: ellipsis; white-space: nowrap; }
.xw .sponsor-desc { color: var(--text-2); font-size: 13px; line-height: 18px; overflow-wrap: break-word; }
.xw .sponsor-visit { display: inline-flex; align-items: center; gap: 3px; width: fit-content; color: var(--blue); font-size: 11.5px; font-weight: 600; line-height: 14px; }
.xw .rail-logo { width: 20px; height: 20px; border-radius: 6px; flex-shrink: 0; align-self: flex-start; margin-top: 2px; }
.xw .rail-items { padding-bottom: 8px; }
/* No hairline under the last row: the open slot below brings its own top line. */
.xw .rail-items > :last-child { border-bottom: 0; }
.xw .fav-solo { width: 18px; height: 18px; border-radius: 50%; flex-shrink: 0; }
.xw .pulse-row:hover { background: var(--hover); }
.xw .sponsored-tool-row:hover { background: var(--hover); }
.xw .sponsored-tool-row:hover .sponsor-visit { color: var(--blue-hover); }
.xw .pulse-title { min-width: 0; overflow: hidden; font-size: 15px; font-weight: 400; line-height: 20px; letter-spacing: -0.008em; text-overflow: ellipsis; white-space: nowrap; }
.xw .rail-sub { display: block; font-size: 13px; font-weight: 400; line-height: 18px; color: var(--text-2); overflow-wrap: break-word; }
.xw .promo-row {
  display: flex; flex-direction: column; align-items: flex-start; gap: 2px; width: 100%; padding: 12px 16px; border: 0; border-top: 1px solid var(--line);
  background: transparent; color: var(--text); cursor: pointer; font-family: inherit; text-align: left; transition: color 0.15s ease;
}
.xw .promo-row-title { font-size: 15px; font-weight: 650; line-height: 20px; letter-spacing: -0.01em; }
.xw .promo-row-sub { color: var(--text-2); font-size: 13px; font-weight: 400; line-height: 18px; }
.xw .promo-row-cta { margin-top: 4px; color: var(--blue); font-size: 13px; font-weight: 600; line-height: 18px; }
.xw .promo-row:hover .promo-row-title { color: var(--blue); }
.xw .promo-row:hover .promo-row-cta { color: var(--blue-hover); text-decoration: underline; text-underline-offset: 3px; }
.xw .promo-row:focus-visible { outline: 2px solid var(--blue); outline-offset: -2px; }
.xw .promo-slot { display: flex; flex-direction: column; gap: 10px; padding: 16px; border-top: 1px solid var(--line); }
/* a Trace ticket, quiet on the white rail: dashed edge, ink stamp, outlined button */
.xw .promo-ticket {
  display: flex; flex-direction: column; align-items: flex-start; gap: 8px;
  padding: 16px 16px 18px; border: 1px dashed #c7c7c7; border-radius: 10px;
  background: #fff; color: var(--text);
}
.xw .promo-stamp {
  display: inline-block; padding: 2px 8px; border: 1.5px solid var(--text); border-radius: 4px;
  background: #fff; color: var(--text); font-size: 11px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
  transform: rotate(-3deg);
}
.xw .promo-ticket-line { margin: 4px 0 0; font-family: var(--serif); font-size: 26px; font-weight: 500; line-height: 1.05; letter-spacing: -0.005em; }
.xw .promo-ticket-sub { margin: 0; font-size: 13px; line-height: 18px; color: var(--text-2); }
.xw .promo-cta {
  width: 100%; height: 42px; margin-top: 6px; border: 1px solid #c7c7c7; border-radius: 4px;
  background: #fff; color: var(--text); cursor: pointer;
  font-family: inherit; font-size: 14.5px; font-weight: 600;
  transition: border-color 0.15s ease, transform 0.15s ease;
}
.xw .promo-cta:hover { border-color: var(--text); }
.xw .promo-cta:active { transform: translateY(1px); }
.xw .promo-cta:focus-visible,
.xw .promo-proof-link:focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; border-radius: 4px; }
.xw .promo-proof-link {
  align-self: center; margin-top: 4px; color: var(--text-3); font-size: 12px; font-weight: 600; line-height: 16px;
  text-decoration: none; white-space: nowrap;
}
.xw .promo-proof-link:hover { color: var(--text); text-decoration: underline; text-underline-offset: 3px; }
.xw .promo-overlay {
  position: fixed; inset: 0; z-index: 400; background: rgba(10,10,10,0.45);
  display: flex; align-items: center; justify-content: center; padding: 20px;
  animation: t-fade-in var(--t-quick) var(--ease-smooth-out);
}
@keyframes t-fade-in { from { opacity: 0; } to { opacity: 1; } }
.xw .promo-modal { animation: t-modal-in var(--t-fast) var(--ease-smooth-out); transform-origin: center; }
@keyframes t-modal-in {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: scale(1); }
}
.xw .promo-modal { width: 100%; max-width: 420px; background: #fff; border-radius: 12px; padding: 22px 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.25); }
.xw .promo-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.xw .promo-title { margin: 0; font-family: var(--serif); font-size: 26px; font-weight: 500; line-height: 1.08; letter-spacing: -0.005em; }
.xw .promo-x { border: none; background: transparent; cursor: pointer; color: var(--text-2); padding: 6px; border-radius: 4px; }
.xw .promo-x:hover { background: var(--hover); }
.xw .promo-price { margin: 0 0 16px; font-size: 13.5px; color: var(--text-2); }
.xw .promo-label { display: block; font-size: 13px; font-weight: 700; margin-bottom: 12px; }
.xw .promo-input {
  display: block; width: 100%; box-sizing: border-box; margin-top: 6px;
  border: 1px solid #8f8f8f; border-radius: 3px; padding: 11px 12px;
  font-size: 15px; font-family: inherit; color: var(--text); background: #fff; outline: none;
}
.xw .promo-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(22, 52, 204, 0.18); }
.xw .promo-error { margin: 0 0 12px; font-size: 13px; color: #d31717; }
.xw .promo-pay {
  width: 100%; height: 46px; border: none; border-radius: 4px;
  background: var(--blue); color: #fff; font-size: 15px; font-weight: 700; font-family: inherit;
  cursor: pointer;
}
.xw .promo-pay:disabled { opacity: 0.7; cursor: wait; }
.xw .promo-support { margin: 12px 0 0; font-size: 12.5px; color: var(--text-2); text-align: center; }
.xw .promo-support a { color: var(--blue); text-decoration: none; }
.xw .promo-support a:hover { text-decoration: underline; }
.xw .celebrate-modal { text-align: center; }
.xw .celebrate-badge {
  width: 56px; height: 56px; border-radius: 50%; margin: 4px auto 12px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,186,124,0.12); color: #00BA7C;
}
.xw .celebrate-title { text-align: center; }
.xw .celebrate-sub { text-align: center; }
.xw .perk-list { margin: 0 0 18px; padding: 0; list-style: none; text-align: left; }
.xw .perk-list li {
  display: flex; gap: 10px; align-items: flex-start;
  padding: 9px 2px; border-bottom: 1px solid var(--line);
  font-size: 14.5px; font-weight: 600;
}
.xw .perk-list li:last-child { border-bottom: none; }
.xw .perk-list svg { flex-shrink: 0; margin-top: 2px; color: #00BA7C; }
.xw .miss-list svg { color: #d31717; }
.xw button.pick { font: inherit; cursor: pointer; }
.xw .pick-danger { color: #d31717; border-color: rgba(211,23,23,0.4); }
.xw .cancel-confirm {
  width: 100%; margin-top: 10px; height: 44px; border: none; background: transparent;
  color: var(--text-2); font-size: 14px; font-weight: 600; font-family: inherit; cursor: pointer;
}
.xw .cancel-confirm:hover { color: #d31717; }
.xw .cancel-confirm:disabled { opacity: 0.6; cursor: wait; }
.xw .rail-sig { font-size: 12.5px; font-weight: 600; color: var(--text-3); font-variant-numeric: tabular-nums; }
.xw .rail-sum { font-size: 13px; line-height: 19px; color: var(--text-2); }

/* profile view */
.xw .avatar { width: 92px; height: 92px; border-radius: 50%; border: 4px solid #fff; background: #fff; object-fit: contain; }
.xw .save-btn {
  display: inline-flex; align-items: center; gap: 6px;
  height: 38px; padding: 0 18px; border-radius: 4px; border: 1px solid #c7c7c7;
  background: var(--bg); color: var(--text-2); font-size: 15px; font-weight: 700; cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.xw .save-btn:hover:not(:disabled) { background: var(--hover); }
.xw .save-btn:disabled { opacity: 0.6; cursor: default; }
.xw .save-btn.primary { background: var(--blue); border-color: var(--blue); color: #fff; }
.xw .save-btn.primary:hover { background: var(--blue-hover); }
@keyframes save-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(22, 52, 204, 0.4); }
  50% { box-shadow: 0 0 0 7px rgba(22, 52, 204, 0); }
}
.xw .save-btn.pulse { animation: save-pulse 1.6s ease-out infinite; }
@media (prefers-reduced-motion: reduce) { .xw .save-btn.pulse { animation: none; } }
.xw .save-note {
  animation: t-panel-in var(--t-slow) var(--ease-smooth-out);
  display: flex; align-items: center; gap: 9px;
  margin: 10px 18px 0; padding: 10px 12px;
  border: 1px solid rgba(0, 186, 124, 0.35); background: rgba(0, 186, 124, 0.08);
  border-radius: 6px; font-size: 13.5px; font-weight: 600; color: var(--text);
}
.xw .save-note-ic {
  animation: t-check-in var(--t-very-slow) var(--ease-smooth-out);
  display: inline-flex; align-items: center; justify-content: center;
  width: 22px; height: 22px; border-radius: 9999px;
  background: var(--green); color: #fff; flex-shrink: 0;
}
.xw .save-note-text { flex: 1; min-width: 0; }
.xw .save-note-cta {
  border: none; background: transparent; color: var(--blue);
  font-size: 13.5px; font-weight: 700; font-family: inherit;
  cursor: pointer; white-space: nowrap; padding: 0;
}
.xw .save-note-cta:hover { text-decoration: underline; text-underline-offset: 3px; }
@keyframes t-check-in {
  0% { opacity: 0; transform: scale(0.5) rotate(-25deg); filter: blur(4px); }
  60% { opacity: 1; transform: scale(1.08) rotate(3deg); filter: blur(0); }
  100% { transform: scale(1) rotate(0); }
}
/* "Make Trace yours": a lavender card, 1440-style (art, serif title, three points) */
.xw .welcome-strip {
  position: relative; display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 18px; align-items: center;
  margin: 14px 16px; padding: 18px 44px 18px 18px; border-radius: 12px; background: var(--lav);
  animation: t-panel-in var(--t-slow) var(--ease-smooth-out);
}
.xw .welcome-strip-art { width: 104px; }
.xw .welcome-strip-art svg { display: block; width: 100%; height: auto; }
.xw .welcome-strip-main { min-width: 0; }
.xw .welcome-strip-title { margin: 0 0 4px; font-family: var(--serif); font-size: 28px; font-weight: 500; line-height: 1.05; letter-spacing: -0.005em; }
.xw .welcome-strip-sub { margin: 0; font-size: 14px; line-height: 1.45; color: var(--text-2); }
.xw .welcome-strip-points { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 10px 0 14px; padding: 0; list-style: none; font-size: 13.5px; font-weight: 600; color: var(--text); }
.xw .welcome-strip-points li { display: inline-flex; align-items: center; gap: 6px; }
.xw .welcome-strip-points svg { color: var(--blue); }
.xw .welcome-strip-cta {
  border: none; border-radius: 4px; background: var(--blue); color: #fff;
  font-size: 15px; font-weight: 600; font-family: inherit;
  height: 40px; padding: 0 18px; cursor: pointer; white-space: nowrap;
  transition: background-color 0.15s ease;
}
.xw .welcome-strip-cta:hover { background: var(--blue-hover); }
.xw .welcome-strip-cta:disabled { opacity: 0.7; cursor: wait; }
.xw .welcome-strip-x {
  position: absolute; top: 8px; right: 8px;
  border: none; background: transparent; color: var(--text-2);
  padding: 8px; border-radius: 4px; cursor: pointer; display: inline-flex;
}
.xw .welcome-strip-x:hover { background: rgba(10, 10, 10, 0.06); color: var(--text); }
@media (max-width: 687px) {
  .xw .welcome-strip { grid-template-columns: 72px minmax(0, 1fr); gap: 14px; align-items: start; margin: 12px 14px; padding: 16px 40px 16px 14px; }
  .xw .welcome-strip-art { width: 72px; margin-top: 4px; }
  .xw .welcome-strip-title { font-size: 24px; }
  .xw .welcome-strip-cta { width: 100%; }
}
.xw .profile-hero { display: flex; gap: 16px; padding: 20px 18px 6px; }
.xw .profile-hero .avatar { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
.xw .profile-hero-main { flex: 1; min-width: 0; }
.xw .profile-hero-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.xw .profile-hero-id { min-width: 0; }
.xw .pro-badge { display: inline-flex; align-items: center; margin-left: 8px; padding: 2px 9px; border-radius: 4px; background: var(--blue); color: #fff; font-size: 12px; font-weight: 800; letter-spacing: 0.02em; vertical-align: middle; }
.xw .profile-name { margin: 0; font-family: var(--serif); font-size: 30px; font-weight: 500; line-height: 1.08; letter-spacing: -0.005em; }
.xw .profile-handle { margin: 2px 0 0; font-size: 14.5px; color: var(--text-3); }
.xw .profile-bio { margin: 10px 0 8px; font-size: 15px; line-height: 20px; }
.xw .profile-stats { display: flex; gap: 6px; align-items: baseline; font-size: 14px; color: var(--text-3); }
.xw .profile-stats b { color: var(--text); font-weight: 700; }
.xw .p-group { padding: 20px 18px 0; }
.xw .p-group-last { padding-bottom: 32px; }
.xw .p-group-title { margin: 0 0 4px; font-family: var(--serif); font-size: 22px; font-weight: 500; line-height: 1.1; letter-spacing: -0.005em; }
.xw .p-group-sub { margin: 0 0 12px; font-size: 13.5px; line-height: 1.5; color: var(--text-3); }
.xw .p-checks { border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.xw .p-check {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  width: 100%; padding: 13px 16px; border: none; border-top: 1px solid var(--line);
  background: var(--bg); color: var(--text); font-family: inherit; font-size: 15px;
  font-weight: 500; text-align: left; cursor: pointer;
  transition: background-color 0.15s ease;
}
.xw .p-check:first-child { border-top: none; }
.xw .p-check:hover { background: var(--hover); }
.xw .p-check.on { font-weight: 700; }
.xw .p-check-ic {
  width: 22px; height: 22px; border-radius: 4px; border: 1.5px solid #8f8f8f;
  display: grid; place-items: center; color: #fff; flex-shrink: 0;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.xw .p-check.on .p-check-ic { background: var(--blue); border-color: var(--blue); }
.xw .p-footnote { margin: 10px 0 0; font-size: 13px; color: var(--text-3); }
.xw .p-footnote.unsaved { color: #c77700; font-weight: 600; }
.xw .p-card { border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.xw .p-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 14px 16px; }
.xw .p-row-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.xw .p-row-title { font-size: 15px; font-weight: 600; }
.xw .p-row-sub { font-size: 13px; line-height: 1.45; color: var(--text-3); }
.xw .p-link {
  border: none; background: none; padding: 0; color: var(--blue);
  font-family: inherit; font-size: 14px; font-weight: 700; text-decoration: none;
  cursor: pointer; white-space: nowrap;
}
.xw .p-link:hover { text-decoration: underline; }
.xw .p-link.danger { color: #d31717; }
.xw .p-switch {
  position: relative; width: 46px; height: 28px; flex-shrink: 0; border: none;
  border-radius: 9999px; background: #c7c7c7; cursor: pointer;
  transition: background-color 0.2s ease;
}
.xw .p-switch:disabled { opacity: 0.5; cursor: default; }
.xw .p-switch.on { background: var(--green); }
.xw .p-switch-knob {
  position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%;
  background: #fff; box-shadow: 0 1px 3px rgba(10, 10, 10, 0.25);
  transition: transform 0.2s var(--ease-smooth-out);
}
.xw .p-switch.on .p-switch-knob { transform: translateX(18px); }
.xw .p-signout {
  width: 100%; padding: 14px 16px; border: 1px solid #c7c7c7; border-radius: 4px;
  background: var(--bg); color: #d31717; font-family: inherit; font-size: 15px;
  font-weight: 700; cursor: pointer; transition: background-color 0.15s ease;
}
.xw .p-signout:hover { background: rgba(211, 23, 23, 0.05); }
.xw .p-signin { width: 100%; }
@media (prefers-reduced-motion: reduce) {
  .xw .p-switch, .xw .p-switch-knob, .xw .p-check, .xw .p-check-ic { transition: none; }
}
@media (max-width: 687px) {
  .xw .profile-hero { padding: 16px 14px 4px; gap: 12px; }
  .xw .profile-hero .avatar { width: 60px; height: 60px; }
  .xw .profile-hero-top { flex-wrap: wrap; }
  .xw .profile-name { font-size: 21px; line-height: 26px; }
  .xw .p-group { padding: 18px 14px 0; }
  .xw .p-group-last { padding-bottom: 28px; }
}
.xw .bm-search {
  border: 1px solid var(--line); border-radius: 4px; background: var(--hover);
  padding: 7px 14px; font-size: 13.5px; font-family: inherit; color: var(--text);
  outline: none; width: 160px;
}
.xw .bm-search:focus { border-color: var(--blue); background: #fff; }
@media (max-width: 687px) { .xw .bm-search { width: 110px; } }

/* empty state + toast */
.xw .empty { padding: 56px 24px; text-align: center; }
.xw .empty-title { margin: 0 0 6px; font-family: var(--serif); font-size: 28px; font-weight: 500; line-height: 1.08; }
.xw .empty-sub { margin: 0; font-size: 15px; color: var(--text-2); }
.xw .empty-retry {
  margin-top: 16px; padding: 9px 20px; border-radius: 4px;
  border: 1px solid #c7c7c7; background: var(--bg); color: var(--text);
  font-size: 14px; font-weight: 700; font-family: inherit; cursor: pointer;
  transition: background-color 0.2s ease;
}
.xw .empty-retry:hover { background: var(--hover); }
.xw .caught-up { margin: 10px 0 30px; padding: 38px 24px; text-align: center; border: 1px solid var(--line); border-radius: 12px; background: var(--bg); }
.xw .caught-up-badge { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 9999px; background: var(--blue); color: #fff; margin-bottom: 12px; }
.xw .caught-up-title { margin: 0 0 6px; font-family: var(--serif); font-size: 28px; font-weight: 500; line-height: 1.08; letter-spacing: -0.005em; color: var(--text); }
.xw .caught-up-sub { margin: 0; font-size: 14px; color: var(--text-2); }

/* older stories */
.xw .older-sep { display: flex; align-items: center; gap: 12px; margin: 22px 18px 2px; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-3); }
.xw .older-sep::before, .xw .older-sep::after { content: ''; height: 1px; background: var(--line); flex: 1; }
.xw .load-older {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  width: 100%; margin: 0; height: auto; padding: 18px;
  border: none; border-top: 1px solid var(--line); border-radius: 0;
  background: transparent; color: var(--text);
  font-size: 15px; font-weight: 700; font-family: inherit;
  cursor: pointer; transition: background-color 0.2s ease;
}
.xw .load-older:hover:not(:disabled) { background: var(--hover); }
.xw .load-older:disabled { opacity: 0.7; cursor: wait; }
.xw .older-end { margin: 16px 18px 34px; text-align: center; font-size: 13.5px; color: var(--text-3); }
.xw .older-error { margin: 0 18px 24px; text-align: center; font-size: 13.5px; font-weight: 600; color: #d31717; }
.xw .toast {
  position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
  max-width: calc(100vw - 32px); text-align: center;
  background: #0a0a0a; color: #fff; font-size: 14px; font-weight: 600;
  padding: 12px 20px; border-radius: 6px; z-index: 900;
  box-shadow: 0 8px 30px rgba(0,0,0,0.25);
  animation: toast-in 0.2s ease-out; white-space: nowrap;
}
@keyframes toast-in { from { opacity: 0; transform: translateX(-50%) translateY(10px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .xw .toast,
  .xw .sort-pill,
  .xw .fav,
  .xw .act-mark[data-burst="true"] .act-ic,
  .xw .nav-count,
  .xw .promo-overlay,
  .xw .promo-modal,
  .xw .save-note,
  .xw .save-note-ic,
  .xw .welcome-strip { animation: none !important; transition: none !important; }
}
${retentionCss}
.xw .ret-sotd { padding: 22px 0 26px; }
.xw .ret-sotd-kicker { padding: 0 18px; margin-bottom: 16px; }
.xw .ret-sotd-shot,
.xw .ret-sotd.lead .ret-sotd-shot { width: 100%; max-width: none; height: 340px; margin: 0 0 22px; }
.xw .ret-sotd-copy { padding: 0 18px; }
/* The feed is a full-screen shell; behind it, the page is white, not the site's cream. */
body:has(> .xw) { background: #ffffff; }
@media (max-width: 687px) {
  .xw, .xw .main { height: 100dvh; }
  /* Pinned to the visible screen: in-app browsers (X's link preview) can size or
     offset the page differently, which left a cream band above the topic chips. */
  .xw { position: fixed; inset: 0; height: auto; }
  .xw .main { height: 100%; }
  .xw .head {
    height: auto; min-height: 53px; flex-wrap: wrap;
    padding: 10px 14px 8px; gap: 8px 10px; align-items: center;
  }
  .xw .head-title { font-size: 24px; }
  .xw .head .sort-seg { margin-left: auto; }
  .xw .post { padding: 16px 14px 12px; }
  .xw .post-row {
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr) auto;
    grid-template-areas:
      "thumb title title"
      "thumb dek dek"
      "meta meta actions";
    column-gap: 12px;
    row-gap: 8px;
    align-items: start;
  }
  .xw .post-row:not(:has(.post-thumb)) {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "title title" "dek dek" "meta actions";
  }
  .xw .post-row:has(.post-thumb-sm) { grid-template-columns: 56px minmax(0, 1fr) auto; }
  .xw .post-copy { display: contents; padding: 0; }
  .xw .post-thumb {
    grid-area: thumb;
    width: 88px; height: 88px; flex: none;
    max-width: none; border-radius: 8px;
    box-shadow: 0 0 0 1px rgba(10, 10, 10, 0.06);
  }
  .xw .post-thumb-sm { width: 56px; height: 56px; border-radius: 8px; }
  .xw .post-title {
    grid-area: title; align-self: start;
    font-size: 22px; margin: 0; line-height: 1.1;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
  }
  .xw .post-dek { grid-area: dek; margin: 0; font-size: 14px; }
  .xw .post-meta { grid-area: meta; margin: 0; min-width: 0; align-self: center; }
  .xw .post-copy > .actions { grid-area: actions; margin: 0; align-self: center; flex-shrink: 0; }
  .xw .post-rank { display: none; }
  .xw .headline {
    margin: 0; border: none; border-radius: 0; border-bottom: 1px solid var(--line);
    box-shadow: none; background: transparent;
  }
  .xw .headline-head { padding: 14px 14px 8px; }
  .xw .headline .post { padding: 14px 14px 12px; }
  .xw .ret-sotd { padding: 18px 0 22px; }
  .xw .ret-sotd-kicker { padding: 0 14px; margin-bottom: 14px; }
  .xw .ret-sotd-shot,
  .xw .ret-sotd.lead .ret-sotd-shot { height: 200px; margin: 0 0 16px; }
  .xw .ret-sotd-copy { padding: 0 14px; }
  .xw .ret-sotd-title { font-size: 28px; }
  .xw .ret-pulse-hook-head { padding: 12px 14px 10px; }
  .xw .ret-pulse-hook-item { flex-direction: column; padding: 14px 0 16px; gap: 12px; }
  .xw .ret-pulse-hook-copy { padding: 0 14px; }
  .xw .ret-pulse-hook-thumb {
    width: 100%; max-width: none; height: 180px; flex: none;
    border-radius: 0; box-shadow: none;
  }
  .xw .ret-pulse-hook-body strong { font-size: 18px; }
}
/* ---------- Today in tech: the illustrated edition layout ---------- */
.xw .mobile-brand, .xw .in-list, .xw .mobile-info { display: none; }
.xw .side-inner { padding: 0 18px 12px 6px; }
.xw .brand { padding: 22px 16px 24px; }
.xw .signin-btn { background: #fff; color: var(--text); border: 1px solid var(--line); }
.xw .signin-btn:hover { background: var(--hover); }
.xw a.nav-item { text-decoration: none; }
.xw .side-foot { padding: 16px 18px 20px; }
.xw .side-foot a { color: inherit; text-decoration: none; }
.xw .side-foot a:hover { text-decoration: underline; text-underline-offset: 3px; }

/* masthead: date, title, the pen-and-ink skyline at its own ratio */
.xw .edition {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 20px 18px 19px; position: relative;
}
.xw .edition::after { content: ''; position: absolute; bottom: 0; left: 18px; right: 18px; border-bottom: 1px solid #202020; }
.xw .edition-text { min-width: 0; }
.xw .edition-date {
  margin: 0; font: 600 11px/16px -apple-system, BlinkMacSystemFont, Arial, sans-serif;
  text-transform: uppercase; letter-spacing: 1.25px; color: #505056; white-space: nowrap;
}
.xw .edition h1 { font: 700 56px/1 var(--serif); margin: 5px 0 0; letter-spacing: -0.025em; }
.xw .edition-art { display: block; width: 43%; height: auto; aspect-ratio: 1800 / 552; margin-right: -8px; flex-shrink: 0; }

/* the story-of-the-day line, with Popular / Recent on the same line */
.xw .ed-sort { height: 64px; gap: 8px; padding: 0 18px; border-bottom: none; }
.xw .ed-sort .ret-sotd-kicker { margin: 0; padding: 0; white-space: nowrap; min-width: 0; }
.xw .ed-sort .ret-sotd-kicker > span:first-child { font: 17px/1 Arial, sans-serif; }
.xw .ed-sort .sort-seg { margin-left: auto; flex-shrink: 0; }
.xw .ed-sort .ret-streak-pill { margin-left: 8px; }
.xw .ed-sort + .ret-sotd { padding-top: 0; }
.xw .ed-sort + .ret-sotd > .ret-sotd-kicker { display: none; }
.xw .ret-sotd-title, .xw .post-title, .xw .detail-title { overflow-wrap: anywhere; }
.xw .ret-sotd-title { text-wrap: balance; }

/* right rail: Trace Daily (guests), sponsors, Tools from Trace */
.xw .right { padding: 26px 8px 60px 24px; }
.xw .right h2, .xw .letter h2 { font: 500 28px/1.1 var(--serif); letter-spacing: -0.012em; margin: 0; }
.xw .mail-heading {
  display: flex; gap: 7px; align-items: center; margin-bottom: 13px;
  font-size: 12px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: var(--blue);
}
.xw .letter p { margin: 9px 0 15px; font: 400 14px/1.45 -apple-system, BlinkMacSystemFont, Arial, sans-serif; color: #4a4a50; }
.xw .letter-time { white-space: nowrap; }
.xw .letter-form { display: grid; gap: 8px; position: relative; }
/* fixed heights: the fields keep their size in a grid, a flex column or a row */
.xw .letter input, .xw .letter-btn {
  box-sizing: border-box; height: 46px; min-height: 46px; flex: 0 0 auto;
  font: 400 15px/20px -apple-system, BlinkMacSystemFont, Arial, sans-serif;
  padding: 0 13px; border: 1px solid #ceced3; border-radius: 6px; min-width: 0; width: 100%;
  color: #161617; background: #fff;
}
.xw .letter input:focus { outline: none; border-color: var(--blue); box-shadow: 0 0 0 3px rgba(22, 52, 204, 0.15); }
.xw .letter-btn { background: var(--blue); color: #fff; font-weight: 600; border: 0; cursor: pointer; white-space: nowrap; }
.xw .letter-btn:hover { background: var(--blue-hover); }
.xw .letter-btn:disabled { opacity: 0.7; cursor: default; }
.xw .letter-btn:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
.xw .letter p.letter-done { display: flex; align-items: center; gap: 6px; margin: 0; font-weight: 500; color: var(--blue); }
.xw .letter-done svg { flex-shrink: 0; }
.xw .letter p.letter-error { margin: 8px 0 0; font-size: 13px; font-weight: 600; color: #971111; }

.xw .partners { margin: 24px 0 0; border-top: 1px solid #1c1c1e; padding: 15px 0 0; }
/* Signed-in readers have no Trace Daily card above it: no rule to separate, so none at the top of the rail. */
.xw .right > .partners:first-child { margin-top: 0; border-top: 0; padding-top: 0; }
.xw .partner-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.xw .partners .sponsor-label { flex-shrink: 0; font-size: 10px; letter-spacing: 1.15px; color: #55565d; font-weight: 700; }
.xw .partners .promo-row { border: none; padding: 12px 0 16px; margin: 0; }
.xw .partners .promo-row-title { font: 500 20px/1.15 var(--serif); letter-spacing: 0; }
.xw .partners .rail-items { padding: 0; }
.xw .partners .sponsored-tool-row { padding: 12px 0 2px; gap: 7px; display: flex; flex-direction: column; align-items: flex-start; border: 0; }
.xw .partners .sponsored-tool-row + .sponsored-tool-row { margin-top: 3px; }
.xw .partners .sponsored-tool-row:not(:last-child) { padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.xw .partners .sponsored-tool-row:hover { background: transparent; }
.xw .partners .sponsored-tool-row:hover .sponsor-title { color: var(--blue); }
.xw .partners .sponsored-tool-heading { width: 100%; }
.xw .partners .sponsor-desc { width: 100%; min-width: 0; overflow-wrap: anywhere; }
.xw .partners .promo-slot { padding: 0; border-top: 0; }
.xw .sponsored-tool-row:not(.house-tool-row) .sponsor-title {
  font: 500 23px/1.1 var(--serif); white-space: normal !important; overflow-wrap: anywhere; text-overflow: clip !important;
}
.xw .sponsored-tool-row:not(.house-tool-row) .rail-logo { height: 23px; width: 23px; border-radius: 5px; }
.xw .sponsored-tool-row:not(.house-tool-row) .sponsor-desc { font-size: 14px; line-height: 1.4; }
.xw .sponsored-tool-row:not(.house-tool-row) .sponsor-visit { font-size: 13px; line-height: 18px; }

.xw .utility { border-top: 1px solid var(--line); }
.xw .utility summary:hover { color: var(--blue); }
.xw .utility summary:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }

.xw .utility summary { cursor: pointer; list-style: none; font-weight: 500; padding: 14px 0; }
.xw .utility summary::-webkit-details-marker { display: none; }
.xw .utility summary::after { content: '+'; float: right; font-size: 20px; }
.xw .utility[open] summary::after { content: '\\2212'; }
.xw .utility .rail { border: 0; border-radius: 0; }
.xw .utility .rail-items { padding-bottom: 6px; }
.xw .rail-group {
  margin: 4px 0 2px; font-size: 10px; line-height: 1.5; font-weight: 700;
  letter-spacing: 1.15px; text-transform: uppercase; color: #55565d;
}
.xw .utility .sponsored-tool-row { padding: 12px 0; }
.xw .utility .sponsored-tool-row:hover { background: transparent; }
.xw .utility .sponsored-tool-row:hover .sponsor-title { color: var(--blue); }

/* sponsor rows that sit in the list: only where the rail is gone */
.xw .sponsored-tool-row--feed, .xw .tools-sponsor-wrap { display: none !important; }
.xw .promo-modal { max-height: 100%; overflow: auto; }
.xw .promo-pay:disabled { opacity: 0.55; cursor: default; }

/* 1101-1340px: keep all three columns, narrower */
@media (min-width: 1101px) and (max-width: 1340px) {
  .xw aside.side { width: 20%; }
  .xw .nav-item { font-size: 17px; padding: 12px; }
  .xw .main { width: 54%; }
  .xw .right { display: block; width: 26%; padding: 24px 16px; }
  .xw .edition h1 { font-size: 48px; }
}

/* phones and tablets: brand bar, masthead, chips, the email under the lead */
@media (max-width: 1100px) {
  .xw .main { max-width: 726px; }
  .xw .mobile-brand {
    display: flex; justify-content: space-between; align-items: center;
    padding: 11px 14px; border-bottom: 1px solid var(--line);
  }
  .xw .mobile-brand .brand-mark { display: flex; align-items: center; gap: 6px; color: inherit; text-decoration: none; background: none; border: 0; padding: 0; cursor: pointer; }
  .xw .mobile-brand .wordmark { font-size: 30px; }
  .xw .mobile-brand .brand-logo { height: 23px; }
  .xw .mobile-brand .mobile-archive {
    display: flex; align-items: center; gap: 6px; min-height: 40px;
    font-weight: 500; font-size: 14px; color: var(--text); text-decoration: none;
  }
  .xw .in-list { display: block; padding: 22px 18px; background: #f6f7ff; border-bottom: 1px solid var(--line); }
  .xw .letter-form { grid-template-columns: minmax(0, 1fr) auto; }
  .xw .letter input { font-size: 16px; }
  .xw .in-list .mail-heading { display: none; }
  .xw .cat-strip { border-top: 1px solid var(--line); }
  .xw .edition::after { display: none; }
  .xw .sponsored-tool-row--feed { display: grid !important; }
  .xw .tools-sponsor-wrap { display: block !important; }
  .xw .tools-sponsor-wrap .sponsored-tool-row, .xw .sponsored-tool-row--feed { padding: 16px 14px; gap: 8px; }
  .xw .tools-sponsor-wrap .promo-row { padding: 12px 14px; justify-content: flex-start; }
  .xw .mobile-info { display: block; padding: 0 16px; }
  .xw .mobile-info .side-foot { padding: 8px 0 20px; }
  .xw .mobile-info .promo-row { padding: 14px 0; }
}
@media (max-width: 687px) {
  .xw .edition { padding: 16px 14px; gap: 0; }
  .xw .edition-date { font-size: clamp(9px, 2.4vw, 11px); letter-spacing: 0.6px; }
  .xw .edition h1 { font-size: clamp(32px, 9.3vw, 46px); margin-top: 3px; }
  .xw .edition-art { position: absolute; right: 0; width: 43%; margin: 0; }
  .xw .ed-sort { height: 56px; min-height: 56px; flex-wrap: nowrap; gap: 0; padding: 0 14px; }
  .xw .ed-sort .ret-sotd-kicker { font-size: 19px; }
  .xw header.ed-sort .ret-streak-pill { display: none; }
  .xw .sort-opt { font-size: 12px; padding: 6px 8px; }
  .xw .cat-strip-track { padding: 8px 14px; gap: 6px; }
  .xw .cat-chip { padding: 6px 10px; font-size: 13px; }
  .xw .in-list { padding: 18px 14px; }
  .xw .in-list h2 { font-size: 24px; }
  .xw .letter p { margin: 6px 0 12px; }
  .xw .letter input, .xw .letter-btn { padding: 0 10px; }
  .xw .letter input { font-size: 16px; }
  .xw .letter-btn { font-size: 14px; }
  .xw .ed-sort + .ret-sotd .ret-sotd-dek { -webkit-line-clamp: 4; }
}
@media (max-width: 370px) {
  .xw .sort-opt svg { display: none; }
  .xw .ed-sort .ret-sotd-kicker { font-size: 17px; }
  .xw .edition-art { width: 40%; }
}
`;
