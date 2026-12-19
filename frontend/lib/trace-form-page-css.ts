/**
 * Small single-task pages (onboarding, waitlist, extension connect, agent
 * OAuth consent) in the homepage's look (lib/trace-landing-css.ts): display
 * serif headings, sans body, cobalt actions and a soft periwinkle wash.
 *
 * Every rule is scoped to `.tp`, the page root, which must also carry
 * HOME_FONT_VARS so --font-hp-serif resolves. Page-specific additions live
 * next to each page and stay under `.tp` too.
 */
export const TRACE_FORM_PAGE_CSS = `
.tp{--ink:#121317;--blue:#1636c8;--blue-deep:#0d258f;--dim:#535663;--faint:#676976;--line:#d9dbe2;--pale:#f3f5ff;--tint:#ecf0ff;--error:#971111;--serif:var(--font-hp-serif),Georgia,serif;
  min-height:100vh;min-height:100dvh;background:#fff;color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
  display:flex;justify-content:center;padding:clamp(28px,6vw,72px) 16px calc(48px + env(safe-area-inset-bottom));overflow-x:clip}
:where(.tp) *{box-sizing:border-box}
:where(.tp) :is(button,input){font:inherit;color:inherit;min-width:0}
:where(.tp) button{appearance:none;border:0;background:none;padding:0;cursor:pointer}
:where(.tp) a{color:inherit}
.tp :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px}
:where(.tp) :is(h1,h2,p,ul){margin:0}
.tp-card{width:100%;max-width:520px}
.tp-logo{display:inline-flex;align-items:center;gap:8px;width:fit-content;margin-bottom:clamp(32px,6vw,52px);font:700 30px/1 var(--serif);letter-spacing:-.03em;color:var(--ink);text-decoration:none}
.tp-logo img{height:26px;width:auto}
.tp-label{font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue);margin-bottom:12px}
.tp-title{font:500 clamp(36px,7.4vw,52px)/1.04 var(--serif);letter-spacing:-.022em;text-wrap:balance;overflow-wrap:anywhere}
.tp-title em{font-family:'Times New Roman',serif;font-style:italic;font-weight:400;color:var(--blue);letter-spacing:-.04em}
.tp-sub{margin:16px 0 28px;font-size:17px;line-height:1.55;color:var(--dim);text-wrap:pretty;overflow-wrap:anywhere}
.tp-sub strong{color:var(--ink);font-weight:600}
.tp-section{margin-bottom:28px}
.tp-heading{font-size:15px;font-weight:600;margin-bottom:12px}
.tp-heading span{font-weight:400;color:var(--faint);margin-left:6px}
.tp-hint{margin-top:12px;font-size:14px;line-height:1.5;color:var(--faint)}
.tp-primary{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;padding:0 20px;border-radius:10px;background:var(--blue);color:#fff;font-size:16px;font-weight:600;text-align:center;text-decoration:none}
.tp-primary:hover{background:var(--blue-deep)}
.tp-primary:disabled{opacity:.6;cursor:default}
.tp-primary:disabled:hover{background:var(--blue)}
.tp-secondary{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin-top:10px;padding:0 20px;border-radius:10px;background:var(--tint);color:var(--blue);font-size:15px;font-weight:600;text-align:center;text-decoration:none}
.tp-secondary:hover{background:#e0e7ff}
.tp-secondary:disabled{opacity:.6;cursor:default}
.tp-quiet{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin-top:6px;color:var(--dim);font-size:15px;font-weight:600;text-align:center;overflow-wrap:anywhere}
.tp-quiet:hover{color:var(--blue)}
.tp-quiet:disabled{opacity:.6;cursor:default}
.tp-link{color:var(--blue);font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.tp-link:hover{color:var(--blue-deep)}
.tp-link:is(button){display:inline;text-align:left}
.tp-error{margin:0 0 14px;padding:12px 14px;border-radius:10px;background:#fff1f1;color:var(--error);font-size:14px;font-weight:600;line-height:1.45;overflow-wrap:anywhere}
.tp-status{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;color:var(--dim)}
.tp-fine{margin-top:22px;font-size:13px;line-height:1.55;color:var(--faint);overflow-wrap:anywhere;text-wrap:pretty}
.tp-fine a{color:var(--dim);text-decoration:underline;text-underline-offset:2px}
.tp-fine a:hover{color:var(--blue)}
.tp-fine code{font-size:12px;background:var(--pale);padding:2px 6px;border-radius:6px;overflow-wrap:anywhere}
.tp-panel{padding:16px 18px;border-radius:12px;background:var(--pale);font-size:15px;line-height:1.5}
.tp-chips{display:flex;flex-wrap:wrap;gap:8px}
.tp-chip{min-height:44px;padding:0 18px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line);font-size:15px;font-weight:500;color:var(--ink)}
.tp-chip:hover{box-shadow:inset 0 0 0 1.5px #a9b4e6}
.tp-chip[aria-pressed=true]{background:var(--tint);box-shadow:inset 0 0 0 1.5px var(--blue);color:var(--blue);font-weight:600}
.tp-check{display:flex;gap:14px;align-items:flex-start;width:100%;padding:16px 18px;border-radius:12px;background:var(--pale);text-align:left;cursor:pointer}
.tp-check input{appearance:none;flex:none;width:22px;height:22px;margin:1px 0 0;border-radius:6px;background:#fff;box-shadow:inset 0 0 0 1.5px #a9b0c8;display:grid;place-items:center;cursor:pointer}
.tp-check input:checked{background:var(--blue);box-shadow:none}
.tp-check input:checked:after{content:'';width:6px;height:11px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:translateY(-1px) rotate(45deg)}
.tp-check input:disabled{opacity:.6;cursor:default}
.tp-check strong{display:block;font-size:16px;font-weight:600;color:var(--ink)}
.tp-check span{font-size:14.5px;line-height:1.5;color:var(--dim)}
.tp-spin{width:16px;height:16px;border-radius:50%;border:2px solid var(--tint);border-top-color:var(--blue);animation:tp-spin .8s linear infinite;flex:none}
@keyframes tp-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.tp-spin{animation-duration:2.4s}}
@media(max-width:540px){
.tp-sub{font-size:16px;margin:14px 0 24px}
.tp-check,.tp-panel{padding:14px 15px}
}
@media(max-width:360px){
.tp{padding-inline:14px}
.tp-title{font-size:33px}
.tp-chip{padding:0 15px;font-size:14.5px}
}
`;
