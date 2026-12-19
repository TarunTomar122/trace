/**
 * The shared base for the editorial content pages (/how-it-works, /agents,
 * /resources), in the homepage's language (lib/trace-landing-css.ts): wide
 * white pages, the display serif for headings, an ink sans for reading, cobalt
 * for actions, a periwinkle wash for alternate sections and yellow only for
 * labels on sample stories. Every rule is scoped to `.ed`, the page root, which
 * also carries HOME_FONT_VARS (--font-hp-serif). Each page adds its own rules
 * (lib/how-css.ts, lib/agents-css.ts, lib/resources-css.ts).
 */
export const EDITORIAL_CSS = `
.ed{--ink:#121317;--blue:#1636c8;--blue-dark:#0d258f;--dim:#535663;--pale:#f3f5ff;--peri:#e3e8ff;--yellow:#fff093;--line:#e4e6ee;--serif:var(--font-hp-serif),Georgia,serif;--mono:var(--font-geist-mono),ui-monospace,SFMono-Regular,Menlo,monospace;font:16px/1.55 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--ink);background:#fff;overflow-x:clip}
.ed *{box-sizing:border-box}
.ed button,.ed input{font:inherit;color:inherit;min-width:0}
.ed button{appearance:none;border:0;background:none;padding:0;cursor:pointer}
.ed a{color:inherit;text-decoration:none}
.ed summary{cursor:pointer}
.ed :focus-visible{outline:3px solid #8fa5fa;outline-offset:4px}
.ed h1,.ed h2,.ed h3,.ed p,.ed ol,.ed ul,.ed blockquote,.ed figure,.ed pre{margin:0}
.ed ol,.ed ul{padding:0;list-style:none}
.ed h1,.ed h2,.ed h3{font-family:var(--serif);font-weight:500;line-height:1.04;letter-spacing:-.022em;text-wrap:balance;overflow-wrap:break-word}
.ed h1{font-size:clamp(44px,6.6vw,112px);font-weight:700;letter-spacing:-.035em;word-spacing:.04em;line-height:1}
.ed h2{font-size:clamp(36px,4.2vw,68px)}
.ed h3{font-size:clamp(24px,2vw,34px);line-height:1.1}
.ed em{font-family:'Times New Roman',serif;font-style:italic;color:var(--blue);font-weight:400;letter-spacing:-.05em}
.ed h1 em,.ed h2 em{margin-right:.1em;margin-left:.02em}
.ed code{font-family:var(--mono);font-size:.88em;overflow-wrap:anywhere}
.ed p code,.ed li code{padding:1px 5px;border-radius:5px;background:var(--pale)}
.ed .wrap{width:88%;max-width:1400px;margin-inline:auto}
.ed .block{padding-block:clamp(64px,7vw,120px)}
.ed .wash{background:var(--pale)}
.ed .label{display:block;font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue);margin-bottom:14px}
.ed .lede{font-size:clamp(18px,1.45vw,23px);line-height:1.48;color:#404350;letter-spacing:-.012em;max-width:34em;text-wrap:pretty}
.ed .body{font-size:clamp(16px,1.15vw,18px);line-height:1.6;color:var(--dim);text-wrap:pretty}
.ed .hero{padding-block:clamp(48px,6vw,112px) clamp(56px,6vw,104px)}
.ed .hero h1{max-width:13em}
.ed .hero .lede{margin-top:clamp(18px,2vw,28px)}
.ed .btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:clamp(24px,2.6vw,36px)}
.ed .btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 22px;border-radius:10px;font-weight:600;font-size:16px;background:var(--blue);color:#fff}
.ed .btn:hover{background:var(--blue-dark)}
.ed .btn-soft{background:#ecf0ff;color:var(--blue)}
.ed .btn-soft:hover{background:#e0e7ff}
.ed .tlink{color:var(--blue);font-weight:600}
.ed .tlink:hover{color:var(--blue-dark);text-decoration:underline;text-underline-offset:3px}
.ed .prose-link{color:var(--blue);font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.ed .prose-link:hover{color:var(--blue-dark)}
.ed .paper{background:#fff;box-shadow:0 14px 42px #10163b14;padding:clamp(22px,3vw,48px);position:relative}
.ed .paper .tag{display:inline-block;background:var(--yellow);color:var(--ink);padding:1px 6px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:650}
.ed .stack{position:relative;isolation:isolate}
.ed .stack:before,.ed .stack:after{content:'';background:#fff;inset:0;position:absolute;transform:rotate(3deg);box-shadow:0 6px 24px #121b5312;z-index:-1}
.ed .stack:after{transform:rotate(1.2deg)}
.ed .codeblock{position:relative;border-radius:12px;background:#141827;color:#eef1f8}
.ed .codeblock pre{padding:16px 18px;font:12.5px/1.7 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere}
.ed .faq{display:grid;grid-template-columns:3fr 5fr;gap:8%;align-items:start}
.ed .faq-side p{margin-top:14px}
.ed details{padding:14px 0}
.ed details summary{font:500 clamp(22px,1.9vw,30px)/1.18 var(--serif);list-style:none;display:flex;gap:15px;justify-content:space-between;align-items:center}
.ed details summary::-webkit-details-marker{display:none}
.ed details summary:after{content:'+';font:400 24px Arial,sans-serif;color:var(--blue);flex-shrink:0}
.ed details[open] summary:after{content:'\\2212'}
.ed details summary:hover{color:var(--blue)}
.ed details>p{margin-top:12px;line-height:1.6;color:var(--dim);max-width:40em;text-wrap:pretty}
.ed .join{display:grid;grid-template-columns:1.1fr 1fr;gap:8%;align-items:end;scroll-margin-top:80px}
.ed .join h2{margin-bottom:16px}
.ed .join .body{max-width:30em}
.ed .hp-signup{width:100%;max-width:500px}
.ed .hp-form{display:flex;gap:7px;width:100%}
.ed .hp-input{flex:1;padding:0 18px;border:0;box-shadow:inset 0 0 0 1.5px #d9dbe2;background:#fff;border-radius:10px;height:54px;width:100%;font-size:16px}
.ed .hp-input::placeholder{color:#767884}
.ed .hp-input:focus{outline:none;box-shadow:inset 0 0 0 2px var(--blue)}
.ed .hp-submit{border-radius:10px;background:var(--blue);color:#fff;font-weight:600;height:54px;padding:0 23px;white-space:nowrap}
.ed .hp-submit:hover{background:var(--blue-dark)}
.ed .hp-submit[aria-disabled=true]{opacity:.7;cursor:default}
.ed .hp-msg{margin:12px 0 0;font-size:14px;font-weight:600;line-height:1.4}
.ed .hp-msg:empty{display:none}
.ed .hp-msg.is-ok{color:var(--blue)}
.ed .hp-msg.is-error{color:#971111}
.ed .fine{display:block;font-size:13px;color:#676976;margin-top:13px}
.ed .fine a{text-decoration:underline;text-underline-offset:2px}
.ed .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media(max-width:990px){
.ed .wrap{width:91%}
.ed .faq,.ed .join{grid-template-columns:minmax(0,1fr);gap:28px}
}
@media(max-width:540px){
.ed .wrap{width:90%}
.ed h1{font-size:clamp(40px,12.4vw,64px);line-height:1.02}
.ed h2{font-size:clamp(32px,9.6vw,44px)}
.ed .block{padding-block:56px}
.ed .btn{flex:1 1 auto}
.ed .hp-input,.ed .hp-submit{height:48px;padding:0 12px}
.ed .hp-submit{font-size:14px}
.ed .stack:before,.ed .stack:after{transform:rotate(1.4deg)}
.ed .stack:after{transform:rotate(.6deg)}
}
@media(max-width:380px){.ed .hp-form{display:grid;grid-template-columns:minmax(0,1fr)}}
`;
