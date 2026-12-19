/**
 * The homepage's sponsor credit and edition preview (LandingShowcase), from
 * the approved landing design. Everything sits under .lsc with its own colour
 * variables and resets, so it looks the same whatever page wraps it; the only
 * thing it takes from outside is the display serif (--font-hp-serif). Selectors
 * carry two classes so a wrapping page's element rules (.page h2, .page a)
 * never win over them.
 */
export const LANDING_SHOWCASE_CSS = `
.lsc {
  --lsc-ink: #121317;
  --lsc-blue: #1636c8;
  --lsc-blue-deep: #0d258f;
  --lsc-dim: #535663;
  --lsc-ph: #eef1fb;
  --lsc-mark: #fff093;
  --lsc-serif: var(--font-hp-serif), Georgia, 'Times New Roman', serif;
  --lsc-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
  background: #fff;
  color: var(--lsc-ink);
  font: 16px/1.5 var(--lsc-sans);
  text-align: left;
}
.lsc *, .lsc *::before, .lsc *::after { box-sizing: border-box; }
.lsc.lsc :where(h2, h3, p, ul, li) { margin: 0; padding: 0; }
.lsc.lsc :where(ul) { list-style: none; }
.lsc.lsc :where(a) { color: inherit; text-decoration: none; }
.lsc.lsc :where(button) {
  appearance: none; font: inherit; color: inherit; border: 0; background: none;
  padding: 0; margin: 0; min-width: 0; cursor: pointer; text-transform: none; letter-spacing: inherit;
}
.lsc.lsc :where(img) { max-width: 100%; }
.lsc.lsc :where(a, button):focus-visible { outline: 3px solid #8fa5fa; outline-offset: 4px; border-radius: 4px; }
.lsc.lsc :where(h2, h3) {
  font-family: var(--lsc-serif); font-weight: 500; line-height: 1.04; letter-spacing: -.022em;
  text-wrap: balance; overflow-wrap: anywhere; color: var(--lsc-ink);
}

/* Sponsor credit, right under the hero */
.lsc .lsc-credit {
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  text-align: center; font-size: 14px; color: var(--lsc-dim); padding: 18px 5%;
}
.lsc .lsc-credit-by { display: inline-flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 2px 6px; }
.lsc .lsc-credit-name {
  display: inline-flex; align-items: center; gap: 4px; min-height: 30px;
  color: var(--lsc-blue); font-weight: 600; font-size: 16px; letter-spacing: -.02em;
}
.lsc .lsc-credit-name:hover { color: var(--lsc-blue-deep); }
.lsc .lsc-credit-name img { display: block; flex: none; border-radius: 50%; width: 23px; height: 23px; object-fit: cover; }
.lsc .lsc-credit-line { text-wrap: balance; line-height: 1.4; max-width: 46ch; }
.lsc .lsc-credit-list {
  display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start;
  gap: 4px clamp(24px, 4vw, 56px); margin-top: 2px;
}
.lsc .lsc-credit-list li { display: flex; flex-direction: column; align-items: center; max-width: 30ch; }
.lsc .lsc-credit-list .lsc-credit-line { font-size: 13px; }

/* Edition preview: header, filters and archive link, then a lead story with
   up to four more beside it, as the feed lays out a day. */
.lsc .lsc-edition {
  width: 88%; max-width: 1500px; margin-inline: auto;
  padding-top: clamp(50px, 5vw, 88px); padding-bottom: clamp(64px, 7vw, 120px);
  scroll-margin-top: 24px;
}
.lsc .lsc-head { display: flex; align-items: baseline; flex-wrap: wrap; justify-content: space-between; column-gap: 12px; }
.lsc .lsc-label {
  width: 100%;
  font-size: 12px; line-height: 1.5; letter-spacing: .115em; text-transform: uppercase;
  font-weight: 650; color: var(--lsc-blue); margin-bottom: 12px;
}
.lsc .lsc-h2 { font-size: clamp(46px, 4.7vw, 80px); }
.lsc .lsc-bar {
  display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between;
  gap: 8px 32px; margin: clamp(18px, 1.8vw, 26px) 0 clamp(26px, 2.6vw, 40px);
}
.lsc .lsc-filters { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px clamp(16px, 1.6vw, 26px); }
.lsc .lsc-filters button {
  padding: 6px 2px; font-size: 16px; line-height: 1.5; font-weight: 550; color: var(--lsc-dim);
  border-radius: 2px;
}
.lsc .lsc-filters button:hover { color: var(--lsc-blue); }
.lsc .lsc-filters button[aria-pressed="true"] {
  color: var(--lsc-ink);
  background: linear-gradient(transparent 62%, var(--lsc-mark) 62%, var(--lsc-mark) 92%, transparent 92%);
}
.lsc .lsc-archive { color: var(--lsc-blue); font-weight: 600; font-size: 15px; padding: 6px 0; white-space: nowrap; }
.lsc .lsc-archive:hover { color: var(--lsc-blue-deep); text-decoration: underline; text-underline-offset: 4px; }

.lsc .lsc-brief {
  display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: clamp(28px, 3.6vw, 64px); align-items: stretch;
}
.lsc .lsc-brief[data-count="1"] { grid-template-columns: minmax(0, 1fr); }
.lsc .lsc-lead { display: block; min-width: 0; }
.lsc .lsc-brief[data-count="1"] .lsc-lead {
  display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 4fr); gap: clamp(28px, 3.6vw, 64px); align-items: center;
}
.lsc .lsc-lead-img, .lsc .lsc-thumb { display: block; width: 100%; background: var(--lsc-ph); object-fit: cover; object-position: 50% 40%; }
.lsc .lsc-lead-img { aspect-ratio: 16 / 9; border-radius: 12px; margin-bottom: 22px; }
.lsc .lsc-brief[data-count="1"] .lsc-lead-img { margin-bottom: 0; }
.lsc .lsc-ph {
  display: flex; align-items: center; justify-content: center; text-align: center; padding: 6px;
  font: 500 clamp(22px, 2vw, 32px)/1.05 var(--lsc-serif); color: var(--lsc-blue); letter-spacing: -.02em;
  overflow-wrap: anywhere;
}
.lsc .lsc-meta { font-size: 14px; font-weight: 650; line-height: 1.45; margin: 0 0 8px; color: var(--lsc-dim); }
.lsc .lsc-lane { color: var(--lsc-blue); }
.lsc .lsc-src { font-weight: 500; }
.lsc .lsc-lead h3 { font-size: clamp(30px, 2.85vw, 50px); line-height: 1.07; }
.lsc .lsc-dek {
  margin-top: 14px; max-width: 62ch; color: #3a3d48;
  font-size: clamp(16px, 1.15vw, 18px); line-height: 1.55; text-wrap: pretty;
}
.lsc .lsc-lead:hover h3, .lsc .lsc-item:hover h3 { color: var(--lsc-blue); }

.lsc .lsc-list { display: flex; flex-direction: column; gap: clamp(20px, 1.7vw, 28px); min-width: 0; }
.lsc .lsc-item {
  display: grid; grid-template-columns: clamp(104px, 11.7vw, 200px) minmax(0, 1fr);
  gap: clamp(14px, 1.3vw, 22px); align-items: center;
}
.lsc .lsc-thumb { aspect-ratio: 4 / 3; border-radius: 9px; }
.lsc .lsc-thumb.lsc-ph { font-size: clamp(14px, 1.05vw, 17px); }
.lsc .lsc-item .lsc-meta { font-size: 13px; margin-bottom: 5px; }
.lsc .lsc-item h3 { font-size: clamp(23px, 1.96vw, 33px); line-height: 1.1; }

.lsc .lsc-empty { color: var(--lsc-dim); font-size: clamp(16px, 1.3vw, 20px); line-height: 1.55; padding: 8px 0; text-wrap: pretty; }
.lsc .lsc-more { text-align: center; margin-top: clamp(36px, 3.4vw, 52px); }
.lsc .lsc-open {
  display: inline-block; color: var(--lsc-blue); background: #ecf0ff; border-radius: 9px;
  padding: 11px 21px; font-weight: 600; font-size: 15px;
}
.lsc .lsc-open:hover { background: #e0e7ff; }

@media (max-width: 1100px) {
  .lsc .lsc-brief { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); }
}
@media (max-width: 990px) {
  .lsc .lsc-edition { width: 91%; }
  .lsc .lsc-filters button { font-size: 15px; }
}
@media (max-width: 820px) {
  .lsc .lsc-brief, .lsc .lsc-brief[data-count] { grid-template-columns: minmax(0, 1fr); gap: 34px; }
  .lsc .lsc-list { gap: 22px; }
  .lsc .lsc-item { grid-template-columns: 30% minmax(0, 1fr); align-items: center; }
  .lsc .lsc-item h3 { font-size: clamp(20px, 3.4vw, 26px); }
}
@media (max-width: 720px) {
  .lsc .lsc-brief[data-count="1"] .lsc-lead { display: block; }
  .lsc .lsc-brief[data-count="1"] .lsc-lead-img { margin-bottom: 20px; }
  .lsc .lsc-lead-img { aspect-ratio: 3 / 2; margin-bottom: 18px; }
  .lsc .lsc-lead h3 { font-size: clamp(28px, 6.4vw, 38px); }
  .lsc .lsc-h2 { font-size: 40px; }
  .lsc .lsc-label { font-size: 11px; }
  .lsc .lsc-open { padding: 10px 16px; font-size: 14px; }
}
@media (max-width: 540px) {
  .lsc .lsc-edition { width: 90%; padding-top: 36px; padding-bottom: 52px; }
  .lsc .lsc-credit { padding: 12px 5%; font-size: 13px; }
  .lsc .lsc-label { margin-bottom: 6px; }
  .lsc .lsc-h2 { font-size: 41px; }
  .lsc .lsc-bar { margin: 12px 0 18px; gap: 4px 24px; }
  .lsc .lsc-archive { text-transform: capitalize; }
  .lsc .lsc-archive span { display: none; }
  .lsc .lsc-filters { gap: 0 16px; }
  .lsc .lsc-filters button { padding: 9px 2px; }
  .lsc .lsc-archive { font-size: 14px; padding: 9px 0; }
  .lsc .lsc-meta { font-size: 12px; }
  .lsc .lsc-item .lsc-meta { font-size: 12px; margin-bottom: 4px; }
  .lsc .lsc-dek { font-size: 16px; }
  .lsc .lsc-item { gap: 14px; }
  .lsc .lsc-item h3 { font-size: 23px; }
}
@media (max-width: 370px) {
  .lsc .lsc-item { grid-template-columns: 34% minmax(0, 1fr); gap: 12px; }
  .lsc .lsc-item h3 { font-size: 21px; }
}
`;
