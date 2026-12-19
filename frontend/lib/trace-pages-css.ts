/**
 * The quiet editorial pages (About, Privacy, Terms, Contact, Delete account,
 * Tools) in the homepage's look (lib/trace-landing-css.ts): the display serif
 * for headings, a readable ink sans for text, cobalt links, a periwinkle wash
 * for asides and a little yellow for dates. Every rule is scoped to `.tp`, the
 * root rendered by components/LegalPageShell.tsx and app/tools/page.tsx, which
 * also carries HOME_FONT_VARS (--font-hp-serif). PublicHeader and Footer sit
 * outside it.
 */
export const TRACE_PAGES_CSS = `
.tp{--ink:#121317;--text:#2b2d36;--dim:#535663;--blue:#1636c8;--blue-dark:#0d258f;--pale:#f3f5ff;--peri:#e3e8ff;--sun:#fff093;--serif:var(--font-hp-serif),Georgia,serif;font:17px/1.65 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:var(--text);background:#fff;overflow-x:clip;-webkit-font-smoothing:antialiased}
.tp *{box-sizing:border-box}
.tp :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:2px}
.tp h1,.tp h2,.tp h3,.tp p,.tp ul,.tp ol,.tp dl,.tp dd{margin:0}
.tp a{color:inherit}
.tp .tp-wrap{width:88%;max-width:1240px;margin-inline:auto}

/* Opening: eyebrow, serif title, one plain line under it. */
.tp .tp-hero{padding-block:clamp(48px,7vw,112px) clamp(28px,3.6vw,56px)}
.tp .tp-label{font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue);margin-bottom:14px}
.tp h1{font-family:var(--serif);font-weight:700;font-size:clamp(52px,6.4vw,104px);line-height:1;letter-spacing:-.03em;word-spacing:.04em;color:var(--ink);text-wrap:balance;overflow-wrap:anywhere;max-width:15ch}
.tp h1 em,.tp h2 em{font-family:'Times New Roman',serif;font-style:italic;font-weight:400;color:var(--blue);letter-spacing:-.06em;margin-right:.1em}
.tp .tp-lede{margin-top:clamp(16px,1.6vw,24px);max-width:34em;font-size:clamp(18px,1.5vw,23px);line-height:1.45;letter-spacing:-.012em;color:#404350;text-wrap:pretty}

/* Body: a quiet rail (pages + contents) and one readable column. */
.tp .tp-body{display:grid;grid-template-columns:minmax(180px,250px) minmax(0,1fr);gap:clamp(40px,7vw,120px);padding-bottom:clamp(72px,9vw,140px)}
.tp .tp-rail{position:sticky;top:92px;align-self:start;display:grid;gap:36px;font-size:15px;line-height:1.4}
.tp .tp-rail b{display:block;font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim);margin-bottom:10px}
.tp .tp-rail ul{list-style:none;padding:0;display:grid;gap:2px}
.tp .tp-rail a,.tp .tp-rail [aria-current]{display:block;padding:6px 0;text-decoration:none;color:var(--dim)}
.tp .tp-rail a:hover{color:var(--blue)}
.tp .tp-rail [aria-current]{color:var(--ink);font-weight:600;box-shadow:inset 3px 0 0 var(--blue);padding-left:12px;margin-left:-15px}
.tp .tp-toc a{padding:5px 0}
.tp .tp-toc-phone{display:none}

/* The reading column. */
.tp .tp-prose{max-width:690px;min-width:0}
.tp .tp-prose>*+*{margin-top:1.1em}
.tp .tp-prose section{scroll-margin-top:84px}
.tp .tp-prose section+section{margin-top:clamp(44px,4.4vw,64px)}
.tp .tp-prose section+p{margin-top:clamp(44px,4.4vw,64px)}
.tp .tp-prose h2{font-family:var(--serif);font-weight:500;font-size:clamp(30px,2.6vw,40px);line-height:1.08;letter-spacing:-.02em;color:var(--ink);text-wrap:balance;overflow-wrap:anywhere;margin-bottom:.55em}
.tp .tp-prose h3{font-size:17px;font-weight:650;color:var(--ink);letter-spacing:-.005em;margin:1.6em 0 .35em}
.tp .tp-prose h2+h3{margin-top:0}
.tp .tp-prose p,.tp .tp-prose li{text-wrap:pretty}
.tp .tp-prose p+p,.tp .tp-prose p+ul,.tp .tp-prose p+ol,.tp .tp-prose ul+p,.tp .tp-prose ol+p{margin-top:.85em}
.tp .tp-prose ul,.tp .tp-prose ol{padding-left:1.3em;display:grid;gap:.4em}
.tp .tp-prose ul{list-style:none;padding-left:1.15em}
.tp .tp-prose ul>li{position:relative}
.tp .tp-prose ul>li:before{content:'';position:absolute;left:-1.05em;top:.68em;width:6px;height:6px;border-radius:50%;background:#9fb0f5}
.tp .tp-prose ol>li::marker{color:var(--blue);font-weight:650}
.tp .tp-prose strong{color:var(--ink);font-weight:650}
.tp .tp-prose a,.tp .tp-link{color:var(--blue);font-weight:550;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:#9fb0f5;overflow-wrap:anywhere}
.tp .tp-prose a:hover,.tp .tp-link:hover{color:var(--blue-dark);text-decoration-color:currentColor}
.tp .tp-caps{font-size:15px;letter-spacing:.01em}

/* Small pieces. */
.tp .tp-hero .tp-updated{margin-top:22px}
.tp .tp-updated{display:inline-block;font-size:14px;line-height:1.4;font-weight:600;color:var(--ink);background:var(--sun);padding:2px 7px}
.tp .tp-aside{background:var(--pale);border-radius:14px;padding:clamp(22px,2.6vw,34px)}
.tp .tp-aside h2{font-size:clamp(26px,2.2vw,32px)}
.tp .tp-end{font-size:15px;color:var(--dim)}
.tp .tp-related{font-size:15px;color:var(--dim)}
.tp .tp-related a{margin-left:.35em}
.tp .tp-related a+a{margin-left:1em}

/* Contact: three plain rows, the address set large. */
.tp .tp-ways{display:grid;gap:26px}
.tp .tp-ways a{display:grid;gap:2px;width:fit-content;max-width:100%;text-decoration:none;font-weight:400;color:inherit}
.tp .tp-ways span{font-size:13px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim)}
.tp .tp-ways strong{font-family:var(--serif);font-weight:500;font-size:clamp(26px,2.6vw,38px);line-height:1.12;letter-spacing:-.015em;color:var(--blue);overflow-wrap:anywhere}
.tp .tp-ways a:hover strong{color:var(--blue-dark);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}

/* Buttons, as on the homepage. */
.tp .tp-button{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:10px;background:var(--blue);color:#fff;font-weight:600;font-size:16px;text-decoration:none;white-space:nowrap}
.tp .tp-button:hover{background:var(--blue-dark)}
.tp .tp-quiet{display:inline-flex;align-items:center;min-height:44px;color:var(--blue);font-weight:600;text-decoration:none}
.tp .tp-quiet:hover{color:var(--blue-dark);text-decoration:underline;text-underline-offset:4px}

/* Tools: one featured tool on a periwinkle field, then the why and an invite. */
.tp .tp-feature{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,5vw,80px);align-items:center;background:var(--pale);border-radius:18px;padding:clamp(28px,4.4vw,72px)}
.tp .tp-feature h2{font-family:var(--serif);font-weight:500;font-size:clamp(38px,4vw,64px);line-height:1.02;letter-spacing:-.022em;color:var(--ink);text-wrap:balance}
.tp .tp-feature p{margin:14px 0 22px;max-width:30em;font-size:clamp(17px,1.35vw,20px);line-height:1.5;color:var(--dim)}
.tp .tp-mock{background:#fff;padding:clamp(20px,2.4vw,32px);box-shadow:0 14px 42px #10163b14;transform:rotate(1.4deg);font-size:14px;line-height:1.45}
.tp .tp-mock .tp-chip{display:inline-block;background:var(--sun);color:var(--ink);font-size:11px;font-weight:650;letter-spacing:.1em;text-transform:uppercase;padding:1px 6px;margin-bottom:12px}
.tp .tp-mock b{display:block;font:500 21px/1.15 var(--serif);color:var(--ink);letter-spacing:-.01em}
.tp .tp-mock p{margin:6px 0 0;font-size:14px;color:var(--dim)}
.tp .tp-mock div+div{margin-top:18px}
.tp .tp-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,7vw,120px);padding-block:clamp(64px,7vw,120px);align-items:start}
.tp .tp-two h2{font-family:var(--serif);font-weight:500;font-size:clamp(34px,3.4vw,54px);line-height:1.04;letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
.tp .tp-two p{color:var(--dim);max-width:34em;text-wrap:pretty}
.tp .tp-two p+p{margin-top:.9em}
.tp .tp-invite{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px 40px;padding-bottom:clamp(72px,9vw,140px)}
.tp .tp-invite h2{font-family:var(--serif);font-weight:500;font-size:clamp(34px,3.4vw,54px);line-height:1.04;letter-spacing:-.02em;color:var(--ink)}
.tp .tp-invite p{margin-top:8px;color:var(--dim)}

@media(max-width:900px){
.tp .tp-wrap{width:91%}
.tp .tp-body{grid-template-columns:minmax(0,1fr);gap:28px}
.tp .tp-rail{position:static;gap:0}
.tp .tp-rail>nav:first-child b{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.tp .tp-rail>nav:first-child ul{display:flex;flex-wrap:wrap;gap:4px 22px}
.tp .tp-rail>nav:first-child [aria-current]{box-shadow:inset 0 -2px 0 var(--blue);padding-left:0;margin-left:0}
.tp .tp-rail>nav:first-child a,.tp .tp-rail>nav:first-child [aria-current]{padding:10px 0}
.tp .tp-rail>.tp-toc{display:none}
.tp .tp-toc-phone{display:block;margin-top:18px;background:var(--pale);border-radius:12px;padding:0 18px}
.tp .tp-toc-phone ul{list-style:none;padding:0;display:grid}
.tp .tp-toc-phone a{display:block;padding:9px 0;color:var(--dim);text-decoration:none}
.tp .tp-toc-phone summary{display:flex;align-items:center;justify-content:space-between;min-height:48px;cursor:pointer;list-style:none;font-weight:600;color:var(--ink)}
.tp .tp-toc-phone summary::-webkit-details-marker{display:none}
.tp .tp-toc-phone summary:after{content:'+';font:400 22px/1 Arial,sans-serif;color:var(--blue)}
.tp .tp-toc-phone[open] summary:after{content:'\\2212'}
.tp .tp-toc-phone[open]{padding-bottom:10px}
.tp .tp-feature,.tp .tp-two{grid-template-columns:minmax(0,1fr)}
.tp .tp-mock{transform:none}
}
@media(max-width:540px){
.tp{font-size:16px}
.tp .tp-wrap{width:auto;margin-inline:16px}
.tp h1{font-size:clamp(40px,13vw,60px)}
.tp .tp-lede{font-size:17px}
.tp .tp-prose h2{font-size:28px}
.tp .tp-feature{border-radius:14px;padding:24px 20px}
.tp .tp-button{width:100%}
.tp .tp-invite{display:grid}
}
`;
