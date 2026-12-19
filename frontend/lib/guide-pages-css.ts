/**
 * The browsing guides: /compare, /newsletters, /solutions, /use-cases and
 * their detail pages (components/guide-pages/GuidePage.tsx). Same language as
 * the homepage (lib/trace-landing-css.ts): ink text on white, the Trace serif
 * for headings, cobalt accent, pale periwinkle washes, a little yellow.
 * Every rule is scoped to `.gp`, the page root, which also carries
 * HOME_FONT_VARS. PublicHeader and Footer bring their own styles.
 */
export const GUIDE_PAGES_CSS = `
.gp{--ink:#121317;--blue:#1636c8;--blue-dk:#0d258f;--dim:#535663;--pale:#f3f5ff;--line:#e4e6ee;--yellow:#fff093;--serif:var(--font-hp-serif),Georgia,serif;background:#fff;overflow-x:clip}
.gp main{font:16px/1.55 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--ink)}
.gp main *{box-sizing:border-box}
.gp main a{color:inherit;text-decoration:none}
.gp [id]{scroll-margin-top:84px}
.gp main :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:4px}
.gp main h1,.gp main h2,.gp main h3,.gp main p,.gp main ul,.gp main ol,.gp main dl,.gp main dd,.gp main figure{margin:0}
.gp main ul,.gp main ol{padding:0;list-style:none}
.gp main h1,.gp main h2,.gp main h3,.gp main summary{font-family:var(--serif);font-weight:500;letter-spacing:-.02em;text-wrap:balance;overflow-wrap:break-word}
.gp main h1{font-size:clamp(46px,6.4vw,104px);font-weight:700;line-height:1.02;letter-spacing:-.032em}
.gp .gp-detail h1{font-size:clamp(38px,4.8vw,78px);line-height:1.04}
.gp main h2{font-size:clamp(34px,3.4vw,56px);line-height:1.06}
.gp main h3{font-size:clamp(22px,1.75vw,28px);line-height:1.15}
.gp main em{font-family:'Times New Roman',serif;font-style:italic;color:var(--blue);font-weight:400;letter-spacing:-.05em;margin-right:.08em}
.gp .gp-wrap{width:88%;max-width:1240px;margin-inline:auto}
.gp .gp-block{padding-block:clamp(56px,6.5vw,104px)}
.gp .gp-wash{background:var(--pale)}
.gp .gp-label{display:block;font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue);margin-bottom:14px}
.gp .gp-mark{background:var(--yellow);color:var(--ink);padding:1px 6px;width:fit-content}
.gp .gp-link{color:var(--blue);font-weight:600;text-decoration:underline;text-decoration-color:#c5cef7;text-underline-offset:3px;text-decoration-thickness:1.5px}
.gp .gp-link:hover{color:var(--blue-dk);text-decoration-color:currentColor}

/* hero */
.gp .gp-hero{padding-block:clamp(44px,6vw,104px) clamp(40px,4.5vw,72px)}
.gp .gp-crumbs{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:14px;color:var(--dim);margin-bottom:22px}
.gp .gp-crumbs a{color:var(--blue);font-weight:600}
.gp .gp-crumbs a:hover{color:var(--blue-dk);text-decoration:underline;text-underline-offset:3px}
.gp .gp-crumbs span[aria-hidden]{color:#a3a6b3}
.gp .gp-hero h1{max-width:15ch}
.gp .gp-detail .gp-hero h1{max-width:22ch}
.gp .gp-lede{max-width:640px;margin-top:22px;font-size:clamp(18px,1.45vw,22px);line-height:1.5;color:#404350;letter-spacing:-.01em;text-wrap:pretty}
.gp .gp-hero-links{display:flex;flex-wrap:wrap;gap:12px 26px;margin-top:28px;font-size:15px}

/* buttons */
.gp .gp-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.gp .gp-btn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 22px;border-radius:10px;font-weight:600;font-size:15px;text-align:center}
.gp .gp-btn-primary{background:var(--blue);color:#fff}
.gp .gp-btn-primary:hover{background:var(--blue-dk)}
.gp .gp-btn-soft{background:#ecf0ff;color:var(--blue)}
.gp .gp-btn-soft:hover{background:#e0e7ff}

/* index lists */
.gp .gp-group+.gp-group{margin-top:clamp(48px,5vw,80px)}
.gp .gp-group-head{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-bottom:26px;max-width:720px}
.gp .gp-group-head p{color:var(--dim);font-size:17px}
.gp .gp-entries{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,5vw,80px)}
.gp .gp-entries.is-three{grid-template-columns:repeat(3,minmax(0,1fr))}
.gp .gp-entries>li{border-top:1px solid var(--line)}
.gp .gp-entry{display:block;padding:24px 0 30px;height:100%}
.gp .gp-entry h2,.gp .gp-entry h3{font-size:clamp(24px,2vw,32px);line-height:1.12;transition:color .15s}
.gp .gp-entry p{margin-top:10px;color:var(--dim);text-wrap:pretty}
.gp .gp-entry .gp-meta{display:block;margin-top:12px;font-size:13px;font-weight:600;color:var(--ink)}
.gp .gp-entry .gp-meta b{font-weight:650;background:var(--yellow);padding:1px 5px;margin-right:6px}
.gp .gp-entry:hover h2,.gp .gp-entry:hover h3{color:var(--blue)}
.gp .gp-entry-go{display:inline-block;margin-top:14px;font-size:14px;font-weight:600;color:var(--blue)}
.gp .gp-entry:hover .gp-entry-go{text-decoration:underline;text-underline-offset:3px}

/* "Leaving a specific app?" style link lists */
.gp .gp-shelf{display:grid;grid-template-columns:4fr 7fr;gap:6%;align-items:start}
.gp .gp-shelf p{color:var(--dim);margin-top:12px;font-size:17px}
.gp .gp-shelf ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 32px}
.gp .gp-shelf li a{display:block;padding:12px 0;border-bottom:1px solid #dfe3f6;font-weight:600;color:var(--blue)}
.gp .gp-shelf li a:hover{color:var(--blue-dk);text-decoration:underline;text-underline-offset:3px}

/* detail: reading column + side facts */
.gp .gp-intro{max-width:760px;font:500 clamp(22px,1.9vw,30px)/1.34 var(--serif);letter-spacing:-.01em;text-wrap:pretty}
.gp .gp-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px clamp(24px,4vw,56px);margin-top:36px;max-width:900px}
.gp .gp-facts dt{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim)}
.gp .gp-facts dd{margin-top:6px;font-weight:600;overflow-wrap:anywhere}
.gp .gp-prose{display:grid;gap:clamp(36px,4vw,56px)}
.gp .gp-row{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:6%;align-items:start}
.gp .gp-row>div>p,.gp .gp-row>p{font-size:clamp(17px,1.3vw,19px);line-height:1.6;color:#33353f;text-wrap:pretty}
.gp .gp-row h2{font-size:clamp(28px,2.4vw,40px)}
.gp .gp-ticks{display:grid;gap:12px}
.gp .gp-ticks li{position:relative;padding-left:26px;font-size:clamp(17px,1.3vw,19px);line-height:1.5;color:#33353f}
.gp .gp-ticks li:before{content:'';position:absolute;left:2px;top:.62em;width:9px;height:9px;border-radius:50%;background:var(--blue)}
.gp .gp-ticks.is-cons li:before{background:#fff;box-shadow:inset 0 0 0 2px var(--ink)}
.gp .gp-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,5vw,80px)}
.gp .gp-pair h2{font-size:clamp(28px,2.4vw,40px);margin-bottom:20px}

/* comparison table */
.gp .gp-table-head{display:grid;gap:10px;margin-bottom:28px;max-width:760px}
.gp .gp-table-head p{color:var(--dim);font-size:16px}
.gp .gp-table{width:100%;border-collapse:collapse;font-size:16px;line-height:1.5;table-layout:fixed}
.gp .gp-table th,.gp .gp-table td{text-align:left;vertical-align:top;padding:18px 20px;border-bottom:1px solid var(--line)}
.gp .gp-table thead th{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim);padding-block:12px;border-bottom:1.5px solid var(--ink)}
.gp .gp-table thead th:first-child{width:24%}
.gp .gp-table tbody th{font-weight:650}
.gp .gp-table .is-trace{background:var(--pale)}
.gp .gp-table thead .is-trace{color:var(--blue)}
.gp .gp-table td{color:#33353f}

/* FAQ */
.gp .gp-faq{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:6%;align-items:start}
.gp .gp-faq dl{display:grid;gap:0}
.gp .gp-faq dl>div{padding-top:22px;border-top:1px solid var(--line)}
.gp .gp-faq dl>div:first-child{border-top:0;padding-top:0}
.gp .gp-faq dt{font:500 clamp(21px,1.7vw,27px)/1.2 var(--serif);letter-spacing:-.015em}
.gp .gp-faq dd{margin:10px 0 24px;color:var(--dim);line-height:1.6;text-wrap:pretty}

/* inline note (Trace's own pitch on review pages) */
.gp .gp-note{background:var(--pale);border-radius:18px;padding:clamp(26px,3.4vw,52px);display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:6%;align-items:center}
.gp .gp-note p{color:var(--dim);font-size:17px;margin-top:12px;text-wrap:pretty}
.gp .gp-note .gp-actions{margin-top:0;justify-content:flex-end}

/* keep browsing */
.gp .gp-browse h2{margin-bottom:28px}
.gp .gp-browse ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 clamp(24px,3.5vw,48px)}
.gp .gp-browse li a{display:block;padding:18px 0 22px;border-top:1px solid #d6dcf5}
.gp .gp-browse li b{display:block;font:500 clamp(21px,1.6vw,26px)/1.15 var(--serif);letter-spacing:-.015em}
.gp .gp-browse li span{display:block;margin-top:6px;font-size:14px;color:var(--dim)}
.gp .gp-browse li a:hover b{color:var(--blue)}

/* closing signup / call to action */
.gp .gp-end{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:8%;align-items:center;scroll-margin-top:76px}
.gp .gp-end>div>p{margin-top:16px;color:var(--dim);font-size:clamp(17px,1.3vw,20px);text-wrap:pretty}
.gp .gp-end small{display:block;font-size:13px;color:#676976;margin-top:13px}
.gp .gp-end small a{text-decoration:underline;text-underline-offset:2px}
.gp .hp-signup{width:100%;max-width:500px}
.gp .hp-form{display:flex;align-items:center;gap:7px;width:100%}
.gp .hp-input{appearance:none;flex:1;min-width:0;font:inherit;color:inherit;border:0;padding:0 18px;box-shadow:inset 0 0 0 1.5px #d9dbe2;background:#fff;border-radius:10px;height:54px;width:100%;font-size:16px}
.gp .hp-input::placeholder{color:#767884}
.gp .hp-submit{appearance:none;border:0;cursor:pointer;font:inherit;border-radius:10px;background:var(--blue);color:#fff;font-weight:600;height:54px;padding:0 23px;white-space:nowrap}
.gp .hp-submit:hover{background:var(--blue-dk)}
.gp .hp-submit[aria-disabled=true]{opacity:.7;cursor:default}
.gp .hp-msg{margin:12px 0 0;font-size:14px;font-weight:600;line-height:1.4}
.gp .hp-msg:empty{display:none}
.gp .hp-msg.is-ok{color:var(--blue)}
.gp .hp-msg.is-error{color:#971111}

/* loading skeleton */
.gp .gp-sk{display:block;border-radius:8px;background:#eef0f7;animation:gp-pulse 1.4s ease-in-out infinite}
@keyframes gp-pulse{50%{opacity:.55}}
@media(prefers-reduced-motion:reduce){.gp .gp-sk{animation:none}.gp .gp-entry h2,.gp .gp-entry h3{transition:none}}

@media(max-width:990px){
.gp .gp-wrap{width:91%}
.gp .gp-entries.is-three{grid-template-columns:repeat(2,minmax(0,1fr))}
.gp .gp-browse ul{grid-template-columns:repeat(2,minmax(0,1fr))}
.gp .gp-shelf,.gp .gp-faq,.gp .gp-row{grid-template-columns:minmax(0,1fr);gap:18px}
.gp .gp-faq{gap:28px}
.gp .gp-note,.gp .gp-end{grid-template-columns:minmax(0,1fr);gap:28px}
.gp .gp-note .gp-actions{justify-content:flex-start}
}
@media(max-width:720px){
.gp .gp-entries,.gp .gp-entries.is-three,.gp .gp-pair{grid-template-columns:minmax(0,1fr)}
.gp .gp-pair{gap:44px}
.gp .gp-facts{grid-template-columns:repeat(2,minmax(0,1fr))}
.gp .gp-label{font-size:11px}
/* comparison table becomes one card per row, each value labelled */
.gp .gp-table,.gp .gp-table tbody,.gp .gp-table tr,.gp .gp-table th,.gp .gp-table td{display:block;width:100%}
.gp .gp-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.gp .gp-table tr{padding:18px 0;border-top:1px solid var(--line)}
.gp .gp-table tbody th,.gp .gp-table td{border:0;padding:0}
.gp .gp-table tbody th{font:500 22px/1.2 var(--serif);letter-spacing:-.015em;margin-bottom:12px}
.gp .gp-table td{padding:12px 14px;border-radius:10px}
.gp .gp-table td+td{margin-top:6px}
.gp .gp-table td:not(.is-trace){padding-inline:14px;box-shadow:inset 0 0 0 1px var(--line)}
.gp .gp-table td:before{content:attr(data-label);display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim);margin-bottom:4px}
.gp .gp-table td.is-trace:before{color:var(--blue)}
}
@media(max-width:540px){
.gp .gp-wrap{width:90%}
.gp main h1{font-size:clamp(40px,12.4vw,60px)}
.gp .gp-detail h1{font-size:clamp(34px,10.2vw,48px)}
.gp main h2{font-size:clamp(30px,9vw,40px)}
.gp .gp-block{padding-block:48px}
.gp .gp-browse ul,.gp .gp-shelf ul{grid-template-columns:minmax(0,1fr)}
.gp .gp-facts{grid-template-columns:minmax(0,1fr)}
.gp .hp-input,.gp .hp-submit{height:48px;padding:0 12px}
.gp .hp-submit{font-size:14px}
.gp .gp-actions .gp-btn{flex:1 1 auto}
}
@media(max-width:370px){.gp .hp-form{display:grid;grid-template-columns:minmax(0,1fr)}}
`;
