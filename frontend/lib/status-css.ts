/**
 * Error and 404 pages (components/StatusPage.tsx), in the landing's type and
 * colour (lib/trace-landing-css.ts): display serif headline, readable system
 * sans, ink on white, cobalt #1636c8 and soft periwinkle. One calm left-aligned
 * block, the buttons, then a short list of other places to read.
 *
 * Deliberately self-contained instead of rendering the landing sheet:
 * not-found.tsx sits in every route's server payload, so whatever it renders
 * is shipped with every page.
 */
export const STATUS_CSS = `
.st {
  --st-ink: #121317; --st-dim: #535663; --st-muted: #676976; --st-line: #d9dbe2;
  --st-blue: #1636c8; --st-blue-dark: #102a9e; --st-pale: #f3f5ff; --st-tint: #ecf0ff;
  --st-serif: var(--font-hp-serif), Georgia, "Times New Roman", serif;
  min-height: 100vh; min-height: 100dvh; display: flex; flex-direction: column;
  background: #fff; color: var(--st-ink); overflow-x: clip;
  /* The root body font is Space Grotesk; the site pages read in the system sans. */
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: 16px; line-height: 1.5;
}
.st a:focus-visible, .st button:focus-visible { outline: 3px solid #8fa5fa; outline-offset: 3px; border-radius: 6px; }

.st-main { flex: 1 0 auto; width: 100%; padding: 88px 24px 112px; }
.st-wrap, .st-more { width: 100%; max-width: 720px; margin: 0 auto; }
.st-label {
  margin: 0 0 16px; font-size: 12px; line-height: 1.5; letter-spacing: 0.115em; text-transform: uppercase;
  font-weight: 650; color: var(--st-blue);
}
.st-h1, .st-item-title { font-family: var(--st-serif); text-wrap: balance; overflow-wrap: anywhere; }
.st-h1 { margin: 0; font-size: clamp(44px, 6.4vw, 88px); font-weight: 700; line-height: 1.02; letter-spacing: -0.03em; }
/* Focused programmatically after an error so screen readers announce it; not an interactive control. */
.st-h1:focus { outline: none; }
.st-lede {
  margin: 22px 0 0; max-width: 560px; font-size: clamp(17px, 1.4vw, 21px); line-height: 1.5;
  color: #404350; letter-spacing: -0.01em; text-wrap: pretty;
}

.st-btns { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.st-btn {
  display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 0 22px;
  border: 0; border-radius: 10px; font: inherit; font-size: 16px; font-weight: 600; line-height: 1.2;
  text-align: center; text-decoration: none; cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.st-btn-dark { background: var(--st-blue); color: #fff; }
.st-btn-dark:hover { background: var(--st-blue-dark); }
.st-btn-line { background: var(--st-tint); color: var(--st-blue); }
.st-btn-line:hover { background: #dfe5ff; }

.st-fine { margin: 24px 0 0; max-width: 560px; font-size: 14.5px; line-height: 1.5; color: var(--st-muted); }
.st-fine a { color: var(--st-blue); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; text-decoration-color: #b9c4f5; }
.st-fine a:hover { text-decoration-color: var(--st-blue); }
.st-ref { display: block; margin-top: 4px; font-size: 13px; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }

.st-more { margin-top: 72px; padding-top: 28px; border-top: 1px solid var(--st-line); }
.st-more-h {
  margin: 0 0 8px; font-size: 12px; line-height: 1.5; letter-spacing: 0.115em; text-transform: uppercase;
  font-weight: 650; color: var(--st-muted);
}
.st-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px 24px; }
.st-item { display: block; padding: 12px 0; color: inherit; text-decoration: none; }
.st-item-title { display: block; font-size: 26px; font-weight: 500; line-height: 1.12; letter-spacing: -0.02em; }
.st-item-text { display: block; margin-top: 4px; font-size: 15px; line-height: 1.4; color: var(--st-dim); text-wrap: pretty; }
.st-item:hover .st-item-title { color: var(--st-blue); }

@media (max-width: 760px) {
  .st-main { padding: 56px 18px 80px; }
  .st-label { font-size: 11px; }
  .st-lede { margin-top: 18px; }
  .st-btns { margin-top: 28px; }
  .st-more { margin-top: 56px; padding-top: 22px; }
  .st-list { grid-template-columns: 1fr; gap: 0; }
  .st-list li + li { border-top: 1px solid #eceef3; }
  .st-item { padding: 14px 0; }
  .st-item-title { font-size: 23px; }
}
@media (max-width: 420px) {
  .st-main { padding-inline: 16px; }
  .st-h1 { font-size: clamp(38px, 12vw, 48px); }
  .st-btns { flex-direction: column; align-items: stretch; }
}
@media (prefers-reduced-motion: reduce) {
  .st-btn { transition: none; }
}
`;
