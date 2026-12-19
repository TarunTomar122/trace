/**
 * The story reader (/articles/<id>, components/StoryPageShell.tsx) in the
 * homepage's look (lib/trace-landing-css.ts): display-serif headline, plain
 * sans for reading, cobalt actions, a pale periwinkle aside.
 *
 * The base rules live in app/globals.css (`.story-page-*`). Everything here is
 * scoped to `.story-page.tr-story` so it out-ranks them without touching the
 * other screens that share those classes. The shared link (variant "share")
 * gets the full reading layout; the in-feed reader (mode "app") only takes
 * the type and colours, its own header stays as the feed's.
 */
const S = '.story-page.tr-story';
const SHARE = '.story-page.tr-story.story-page--share';

export const STORY_PAGE_CSS = `
${S}{--ink:#121317;--text:#2b2e38;--dim:#535663;--mute:#686b78;--line:#e3e5ec;--blue:#1636c8;--blue-dark:#0d258f;--pale:#f3f5ff;--lav:#ecf0ff;--serif:var(--font-hp-serif),Georgia,serif;
  --story-blue:var(--blue);--story-blue-dark:var(--blue-dark);--story-text:var(--ink);--story-muted:var(--dim);--story-faint:var(--mute);--story-border:var(--line);--story-surface:#fff;
  background:#fff;color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
${S} :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:2px}

/* public header: the homepage's wordmark and soft "open" button */
${S} .story-page-header{position:static;padding:0;background:#fff}
${S} .story-page-nav{width:min(1240px,calc(100% - 40px));max-width:none;height:auto;margin:0 auto;padding:22px 0;border:0;border-radius:0;background:none;box-shadow:none}
${S} .story-page-logo{gap:8px;color:var(--ink);font:700 30px/1 var(--serif);letter-spacing:-.03em}
${S} .story-page-logo img{height:26px;width:auto}
${S} .story-page-cta{padding:10px 18px;border-radius:9px;background:var(--lav);color:var(--blue);font-size:15px;font-weight:600;box-shadow:none}
${S} .story-page-cta:hover{background:#e0e7ff;transform:none}
${S} .story-page-back{color:var(--dim);font-size:15px;font-weight:550}
${S} .story-page-back:hover{color:var(--blue)}
${S} .story-page-share{border:0;border-radius:9px;background:var(--lav);color:var(--blue);font-weight:600}
${S} .story-page-share:hover:not(:disabled){color:var(--blue-dark);background:#e0e7ff}

/* type shared by both modes */
${S} .story-page-title{font-family:var(--serif);font-weight:500;letter-spacing:-.02em;color:var(--ink);text-wrap:balance;overflow-wrap:break-word}
${S} .story-page-dek{font-family:inherit;color:var(--dim);font-size:clamp(18px,1.4vw,20px);line-height:1.5;text-wrap:pretty}
${S} .story-page-body{font-family:inherit;color:var(--text);font-size:clamp(17.5px,1.2vw,19px);line-height:1.7}
${S} .story-page-body p{margin:0 0 1.1em;text-wrap:pretty}
${S} .story-page-body :is(ul,ol){margin:0 0 1.2em;padding-left:1.3em}
${S} .story-page-body ul{list-style:disc}
${S} .story-page-body ol{list-style:decimal}
${S} .story-page-body li{margin:.4em 0;padding-left:.2em}
${S} .story-page-body li::marker{color:var(--blue)}
${S} .story-page-body strong{color:var(--ink);font-weight:650}
${S} .story-page-body a{color:var(--blue);text-decoration:underline;text-decoration-color:rgba(22,54,200,.32);text-underline-offset:3px}
${S} .story-page-body a:hover{color:var(--blue-dark);text-decoration-color:currentColor}
${S} .story-page-body :is(h1,h2,h3,h4){margin:1.6em 0 .5em;font-family:var(--serif);font-weight:500;letter-spacing:-.015em;line-height:1.15;color:var(--ink)}
${S} .story-page-body h2{font-size:1.45em}
${S} .story-page-body :is(h3,h4){font-size:1.2em}
${S} .story-page-card{padding:22px 24px 24px;border:0;border-radius:6px;background:var(--pale);box-shadow:none}
${S} .story-page-card .story-page-body{font-size:17px;line-height:1.65}
${S} .story-page-section-title{margin-bottom:8px;color:var(--blue);font-size:12px;font-weight:650;letter-spacing:.11em;text-transform:uppercase}
${S} .story-page-actions{align-items:center;gap:12px;margin-top:36px;padding-top:20px;border-top:1px solid var(--line)}
${S} .story-page-btn-primary{padding:12px 20px;border-radius:9px;background:var(--blue);font-size:15px;box-shadow:none}
${S} .story-page-btn-primary:hover{background:var(--blue-dark);transform:none}
${S} .story-page-meta{color:var(--mute);font-size:14px}

/* the shared link: one measured column, picture on top, no card frame */
${SHARE} .story-page-main{width:min(700px,calc(100% - 40px));max-width:none;margin:0 auto;padding:clamp(8px,2vw,28px) 0 clamp(64px,8vw,104px)}
${SHARE} .story-share-article{overflow:visible;border:0;border-radius:0;background:none;box-shadow:none}
${SHARE} .story-share-hero{min-height:0;margin-bottom:clamp(28px,3.4vw,44px);border-radius:6px;background:var(--pale)}
${SHARE} .story-share-hero img{height:clamp(210px,38vw,400px)}
${SHARE} .story-share-overview{padding:0}
${SHARE} .story-page-title{max-width:none;margin:0 0 24px;font-size:clamp(34px,4.4vw,54px);line-height:1.04}
${SHARE} .story-page-body{max-width:none}
${SHARE} .story-page-section-title{font-size:12px;letter-spacing:.11em}
${SHARE} .story-page-source-time{margin-left:auto;color:var(--mute);font-size:13.5px;letter-spacing:0;text-transform:none}
${SHARE} .story-page-promo{margin-top:56px;padding:28px 30px 30px;border:0;border-radius:6px;background:var(--pale);box-shadow:none}
${SHARE} .story-page-promo-title{margin-bottom:8px;font:500 clamp(25px,2.4vw,32px)/1.1 var(--serif);letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
${SHARE} .story-page-promo-copy{margin-bottom:20px;color:var(--dim);font-size:16.5px;line-height:1.6}

/* the in-feed reader keeps its frame; only a calmer headline */
.story-page.tr-story.story-page--app .story-page-title{font-weight:500;font-size:clamp(32px,4.2vw,48px);line-height:1.05}

@media (max-width:639px){
  ${SHARE} .story-page-main{width:calc(100% - 32px);padding-top:4px}
  ${SHARE} .story-page-source-time{width:100%;margin-left:0}
  ${SHARE} .story-page-promo{padding:22px 20px 24px}
  ${S} .story-page-nav{width:calc(100% - 32px);padding:16px 0}
  ${S} .story-page-logo{font-size:27px}
}
@media (prefers-reduced-motion:reduce){${S} *{transition:none!important}}
`;
