/**
 * The blog (/blog, /blog/category/*, /blog/<post>), in the homepage's look
 * (lib/trace-landing-css.ts): the "Trace" display serif for headlines, a
 * plain sans for reading, cobalt for links and labels, a pale periwinkle
 * wash for asides and a little highlighter yellow.
 *
 * Two modes share the tokens: listing pages (masthead, topic nav, a lead
 * guide and a dated reading list) and reading pages (one measured column).
 * The 10 static posts (app/blog/<name>/page.tsx) keep their own Tailwind
 * markup; the `.editorial-static-article` rules restyle it. Unlayered rules
 * out-rank Tailwind's layers; !important is only used where a post sets an
 * inline style (its old heading font).
 *
 * Everything is scoped to `.tb`, the root EditorialArticleShell renders.
 * BlogCTA's cards (`.bl-mail`, `.bl-cta`, the `.hp-*` form) are styled here.
 */

// The article body: the static posts' `.prose` block and the dynamic page's `.tb-prose`.
const P = '.tb :is(.editorial-static-article .prose, .tb-prose)';
// Skip anything inside a CTA card (`not-prose`): those carry their own styles.
const NP = ':not(.not-prose *)';
const STATIC = '.tb .editorial-static-article';

export const BLOG_CSS = `
.tb{--ink:#121317;--text:#2b2e38;--dim:#535663;--mute:#686b78;--line:#e3e5ec;--blue:#1636c8;--blue-dark:#0d258f;--pale:#f3f5ff;--lav:#ecf0ff;--yellow:#fff093;--warm:#f8f8f6;--serif:var(--font-hp-serif),Georgia,serif;
  font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:var(--ink);background:#fff;overflow-x:clip}
:root:has(.tb){scroll-padding-top:84px}
.tb *{box-sizing:border-box}
.tb main :focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:2px}
.tb main :is(h1,h2,h3,p,ol,ul,figure){margin:0}
.tb .tb-h1,.tb .tb-title,.tb .tb-lead-title,.tb .tb-row-title,.tb .tb-aux-title,.tb .tb-faq-q,.tb .bl-mail-title,.tb .bl-cta-title{
  font-family:var(--serif);font-weight:500;letter-spacing:-.02em;text-wrap:balance;color:var(--ink);overflow-wrap:break-word}
.tb .tb-h1 em{font-family:'Times New Roman',serif;font-style:italic;font-weight:400;color:var(--blue);letter-spacing:-.05em;margin-right:.08em}
.tb .tb-label,.tb .tb-kicker{font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650;color:var(--blue)}
.tb .tb-wrap{width:min(1240px,calc(100% - 48px));margin-inline:auto}
.tb .tb-col{width:min(700px,calc(100% - 40px));margin-inline:auto}

/* ---------- listing pages: masthead and topics ---------- */
.tb .tb-mast{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:24px 7%;align-items:end;padding:clamp(48px,6vw,104px) 0 clamp(28px,3vw,44px)}
.tb .tb-mast .tb-label{grid-column:1/-1;margin-bottom:-6px}
.tb .tb-h1{font-weight:700;font-size:clamp(46px,6.2vw,100px);line-height:1;letter-spacing:-.032em}
.tb .tb-mast-side{padding-bottom:.6vw}
.tb .tb-deck{font-size:clamp(17px,1.35vw,20px);line-height:1.5;color:var(--dim);text-wrap:pretty;max-width:34em}
.tb .tb-label a{color:inherit;text-decoration:none}
.tb .tb-label a:hover{text-decoration:underline;text-underline-offset:3px}
.tb .tb-mast .tb-btn{margin-top:22px}
.tb .tb-btn{display:inline-flex;align-items:center;min-height:48px;padding:0 21px;border-radius:9px;background:var(--blue);color:#fff;font-size:15.5px;font-weight:600;text-decoration:none;transition:background-color .15s ease}
.tb .tb-btn:hover{background:var(--blue-dark)}
.tb .tb-btn.is-soft{background:var(--lav);color:var(--blue)}
.tb .tb-btn.is-soft:hover{background:#e0e7ff}

.tb .tb-topics{padding:16px 0 0}
.tb .tb-topics ul{display:flex;flex-wrap:wrap;gap:8px 30px;list-style:none;padding:0}
.tb .tb-topics a{display:inline-block;padding:6px 0;color:var(--dim);font-size:15.5px;font-weight:550;text-decoration:none}
.tb .tb-topics a:hover{color:var(--blue)}
.tb .tb-topics a[aria-current=page]{color:var(--ink);box-shadow:inset 0 -.45em 0 var(--yellow)}

/* ---------- listing pages: lead guide and the reading list ---------- */
.tb .tb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.tb .tb-stretch{color:inherit;text-decoration:none}
.tb .tb-stretch:after{content:'';position:absolute;inset:0;z-index:1}
.tb .tb-stretch:focus-visible{outline:none}
.tb .tb-stretch:focus-visible:after{outline:3px solid #8fa5fa;outline-offset:6px;border-radius:4px}

.tb .tb-lead{position:relative;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:32px 5.5%;align-items:center;margin-top:clamp(36px,4vw,60px)}
.tb .tb-lead-img{position:relative;aspect-ratio:4/3;border-radius:6px;overflow:hidden;background:var(--pale)}
.tb .tb-lead .tb-kicker span{display:inline-block;margin-right:8px;padding:0 6px;background:var(--yellow);color:var(--ink)}
.tb .tb-lead-title{margin-top:14px;font-size:clamp(32px,3.5vw,54px);line-height:1.04}
.tb .tb-lead-ex{margin-top:18px;font-size:clamp(17px,1.3vw,19px);line-height:1.55;color:var(--dim);text-wrap:pretty}
.tb .tb-when{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:20px;color:var(--mute);font-size:14.5px}
.tb .tb-lead:hover .tb-lead-title,.tb .tb-row:hover .tb-row-title{color:var(--blue)}

.tb .tb-index{padding:clamp(64px,7vw,112px) 0 clamp(64px,7vw,104px)}
.tb .tb-index-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:8px}
.tb .tb-index-head p{color:var(--mute);font-size:14.5px}
.tb .tb-list{list-style:none;padding:0}
.tb .tb-row{position:relative;display:grid;grid-template-columns:168px minmax(0,1fr) 208px;gap:6px 44px;padding:30px 0;border-top:1px solid var(--line)}
.tb .tb-row:last-child{border-bottom:1px solid var(--line)}
.tb .tb-row-meta{display:flex;flex-direction:column;gap:6px;color:var(--mute);font-size:14px;padding-top:4px}
.tb .tb-row-title{font-size:clamp(24px,2.05vw,31px);line-height:1.12}
.tb .tb-row-ex{margin-top:10px;max-width:62ch;font-size:16.5px;line-height:1.55;color:var(--dim);text-wrap:pretty}
.tb .tb-row-time{margin-top:12px;color:var(--mute);font-size:14px}
.tb .tb-row-img{position:relative;aspect-ratio:3/2;border-radius:4px;overflow:hidden;background:var(--pale);align-self:start}
.tb .tb-list.is-compact .tb-row{grid-template-columns:168px minmax(0,1fr);padding:24px 0}
.tb .tb-list.is-compact .tb-row-title{font-size:clamp(22px,1.9vw,27px)}
.tb .tb-list.is-compact .tb-row-ex{font-size:16px}
.tb .tb-empty{padding:40px 0;font-size:18px;color:var(--dim)}
.tb .tb-empty a{color:var(--blue);font-weight:600}

.tb .tb-end{background:var(--pale);padding:clamp(56px,6vw,96px) 0}
.tb .tb-end .bl-mail{width:min(760px,calc(100% - 40px));margin:0 auto;padding:0;background:none}

/* ---------- reading pages ---------- */
.tb .tb-article{padding:clamp(28px,3.4vw,52px) 0 clamp(72px,8vw,112px)}
.tb .tb-crumbs ol{display:flex;flex-wrap:wrap;gap:4px 0;list-style:none;padding:0;color:var(--mute);font-size:14.5px}
.tb .tb-crumbs li+li:before{content:'/';margin:0 10px;color:#b9bcc8}
.tb .tb-crumbs a{color:var(--dim);text-decoration:none;font-weight:550}
.tb .tb-crumbs a:hover{color:var(--blue)}
.tb .tb-art-head{margin-top:clamp(28px,3vw,44px)}
.tb .tb-tag{display:inline-block;padding:1px 6px;background:var(--yellow);color:var(--ink);font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650;text-decoration:none}
a.tb-tag:hover{box-shadow:inset 0 -2px 0 var(--ink)}
.tb .tb-title{margin-top:16px;font-size:clamp(38px,5vw,64px);line-height:1.03}
.tb .tb-art-deck{margin-top:20px;font-size:clamp(19px,1.5vw,22px);line-height:1.48;color:var(--dim);text-wrap:pretty}
.tb .tb-byline{display:flex;flex-wrap:wrap;gap:4px 20px;margin-top:22px;color:var(--mute);font-size:14.5px}
.tb .tb-byline a{color:var(--ink);font-weight:600;text-decoration:none}
.tb .tb-byline a:hover{color:var(--blue)}
.tb .tb-hero{position:relative;width:min(1040px,calc(100% - 40px));margin:clamp(32px,3.6vw,52px) auto 0;aspect-ratio:2/1;border-radius:6px;overflow:hidden;background:var(--pale)}

.tb .tb-toc{margin-top:clamp(36px,4vw,52px);padding:24px 28px 26px;background:var(--pale);border-radius:6px}
.tb .tb-toc ol{margin-top:12px;padding-left:1.4em;columns:2;column-gap:36px}
.tb .tb-toc li{break-inside:avoid;padding:4px 0 4px 2px;font-size:15.5px;line-height:1.4;color:var(--mute)}
.tb .tb-toc li::marker{color:var(--blue);font-size:13px;font-weight:650}
.tb .tb-toc a{color:var(--ink);text-decoration:none}
.tb .tb-toc a:hover{color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.tb .tb-prose{margin-top:clamp(36px,4vw,52px)}
.tb .tb-prose>section:first-child>h2:first-child{margin-top:0}

.tb .tb-aux{margin-top:clamp(56px,6vw,80px)}
.tb .tb-aux-title{font-size:clamp(28px,2.6vw,36px);line-height:1.1;margin-bottom:18px}
.tb .tb-sources{list-style:none;padding:0;counter-reset:src}
.tb .tb-sources li{counter-increment:src;display:grid;grid-template-columns:2.2em minmax(0,1fr);padding:8px 0;font-size:16px;line-height:1.45}
.tb .tb-sources li:before{content:counter(src);color:var(--mute);font-size:13.5px;padding-top:2px;font-variant-numeric:tabular-nums}
.tb .tb-sources a{color:var(--ink);text-decoration:underline;text-decoration-color:#c9cee6;text-underline-offset:3px;overflow-wrap:anywhere}
.tb .tb-sources a:hover{color:var(--blue);text-decoration-color:currentColor}
.tb .tb-sources span{color:var(--mute)}
.tb .tb-faq{display:grid;gap:26px}
.tb .tb-faq-q{font-size:clamp(21px,1.8vw,25px);line-height:1.2}
.tb .tb-faq-a{margin-top:8px;font-size:17.5px;line-height:1.65;color:var(--text)}
.tb .tb-aux .tb-list{margin-top:4px}
.tb .tb-more{margin-top:clamp(48px,5vw,72px)}
.tb .tb-more ul{display:flex;flex-wrap:wrap;gap:6px 26px;list-style:none;padding:0;margin-top:10px}
.tb .tb-more a{color:var(--blue);font-weight:600;font-size:15.5px;text-decoration:none}
.tb .tb-more a:hover{color:var(--blue-dark);text-decoration:underline;text-underline-offset:3px}

/* ---------- static posts (EditorialArticleShell) ---------- */
${STATIC}{color:var(--text)}
${STATIC}>div{width:min(700px,calc(100% - 40px));max-width:none;margin:0 auto;padding:clamp(28px,3.4vw,52px) 0 clamp(72px,8vw,112px)}
${STATIC} nav[aria-label="Breadcrumb"]{margin:0}
${STATIC} nav[aria-label="Breadcrumb"] ol{gap:4px 10px;margin:0;padding:0;list-style:none;font-size:14.5px;line-height:1.5;color:var(--mute)}
${STATIC} nav[aria-label="Breadcrumb"] li{margin:0;padding:0;color:var(--mute);font-size:14.5px}
${STATIC} nav[aria-label="Breadcrumb"] li[aria-hidden="true"]{color:#b9bcc8}
${STATIC} nav[aria-label="Breadcrumb"] li[aria-current="page"]{color:var(--mute);font-weight:400}
${STATIC} nav[aria-label="Breadcrumb"] a{color:var(--dim);font-weight:550;text-decoration:none}
${STATIC} nav[aria-label="Breadcrumb"] a:hover{color:var(--blue)}
${STATIC} header{margin:clamp(28px,3vw,44px) 0 clamp(32px,3.6vw,48px)}
${STATIC} header>span:first-child{display:inline-block;padding:1px 6px;background:var(--yellow);color:var(--ink);font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650}
${STATIC} header h1{margin:16px 0 0!important;font-family:var(--serif)!important;font-weight:500!important;font-size:clamp(38px,5vw,64px);line-height:1.03;letter-spacing:-.02em;color:var(--ink)!important;text-wrap:balance;overflow-wrap:break-word}
${STATIC} header>div{display:flex;flex-wrap:wrap;gap:4px 20px;margin:22px 0 0;color:var(--mute);font-size:14.5px;line-height:1.5}
${STATIC} header>div a{color:var(--ink);font-weight:600;text-decoration:none}
${STATIC} header>div a:hover{color:var(--blue)}
${STATIC} .prose{max-width:none;color:var(--text);font-size:19px;line-height:1.7}

/* ---------- article body (static .prose and dynamic .tb-prose) ---------- */
${P} :is(h2,h3)${NP}{font-family:var(--serif)!important;font-weight:500!important;letter-spacing:-.02em;color:var(--ink)!important;text-wrap:balance;scroll-margin-top:84px}
${P} h2${NP}{margin:2.1em 0 .55em;font-size:clamp(29px,2.9vw,38px);line-height:1.1}
${P} h3${NP}{margin:1.8em 0 .45em;font-size:clamp(23px,2vw,26px);line-height:1.2}
${P} p${NP}{margin:0 0 1.15em;font-size:19px;line-height:1.7;color:var(--text);text-wrap:pretty}
${STATIC} .prose>p.text-xl${NP}{margin:0 0 1.4em;font-size:clamp(20px,1.6vw,22px);line-height:1.55;color:var(--ink)}
${P} :is(ul,ol)${NP}{margin:0 0 1.4em;padding-left:1.35em;list-style-position:outside}
${P} ul${NP}{list-style-type:disc}
${P} ol${NP}{list-style-type:decimal}
${P} li${NP}{margin:.5em 0;padding-left:.25em;font-size:18.5px;line-height:1.62;color:var(--text)}
${P} li${NP}::marker{color:var(--blue)}
${P} strong${NP}{font-weight:650;color:var(--ink)}
${P} a${NP}{color:var(--blue);font-weight:500;text-decoration:underline;text-decoration-color:rgba(22,54,200,.32);text-underline-offset:3px;transition:text-decoration-color .15s ease}
${P} a${NP}:hover{color:var(--blue-dark);text-decoration-color:currentColor}
${P} hr${NP}{margin:3em 0;border:0;border-top:1px solid var(--line)}
${P} hr${NP}:has(+ div.bg-gray-50){display:none}
${P} img${NP}{max-width:100%;height:auto;border-radius:6px}
${P} blockquote${NP}{margin:1.8em 0;padding:.1em 0 .1em 1.1em;border:0;box-shadow:inset 4px 0 0 var(--yellow);font-family:var(--serif);font-size:clamp(23px,2vw,27px);font-style:normal;font-weight:500;line-height:1.3;color:var(--ink)}
${P} blockquote${NP} p{margin:0;font-size:inherit;line-height:inherit;color:inherit}
${P} code${NP}{padding:2px 6px;border-radius:4px;background:var(--pale);color:var(--ink);font-size:.88em;font-weight:400}
${P} code${NP}::before,${P} code${NP}::after{content:none}
${P} pre${NP}{margin:1.6em 0;padding:16px 20px;overflow-x:auto;border-radius:6px;background:var(--pale);color:var(--ink);font-size:15px;line-height:1.6}
${P} pre${NP} code{padding:0;background:none}

/* comparison tables: hairline rows that scroll sideways inside their own frame */
${P} div.overflow-x-auto${NP}{margin:2em 0 2.2em;overflow-x:auto;border:1px solid var(--line);border-radius:6px;background:#fff;-webkit-overflow-scrolling:touch}
${P} table${NP}{width:100%;min-width:600px;margin:0;border:0;border-collapse:separate;border-spacing:0;font-size:15.5px;line-height:1.45}
${P} :is(th,td)${NP}{padding:13px 16px;border:0;border-bottom:1px solid var(--line);text-align:left;vertical-align:top;color:var(--text)}
${P} tbody tr:last-child :is(th,td)${NP}{border-bottom:0}
${P} thead tr${NP},${P} thead :is(th,td)${NP}{background:var(--pale)}
${P} th${NP}{color:var(--ink);font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:650;white-space:nowrap}
${P} tbody td:first-child${NP}{color:var(--ink);font-weight:600}

/* "Read Next" at the foot of the static posts: a short list, no box */
${P} div.bg-gray-50${NP}{margin:clamp(48px,5vw,72px) 0 0;padding:0;border-radius:0;background:none}
${P} div.bg-gray-50 h3${NP}{margin:0 0 6px;font-family:inherit!important;font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650!important;color:var(--blue)!important}
${P} div.bg-gray-50 ul${NP}{margin:0;padding:0;list-style:none}
${P} div.bg-gray-50 li${NP}{margin:0;padding:10px 0;font-family:var(--serif);font-size:clamp(21px,1.9vw,25px);font-weight:500;line-height:1.2;letter-spacing:-.015em}
${P} div.bg-gray-50 a${NP}{color:var(--ink);font-weight:500;text-decoration:none}
${P} div.bg-gray-50 a${NP}:hover{color:var(--blue);text-decoration:underline;text-decoration-thickness:1px}

/* ---------- BlogCTA: the Trace Daily card ---------- */
.tb .bl-mail{margin:48px 0;padding:30px 32px 32px;border-radius:6px;background:var(--pale)}
.tb .bl-mail-kicker{font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650;color:var(--blue)}
.tb .bl-mail-title{margin-top:8px;font-size:clamp(25px,2.4vw,32px);line-height:1.1}
.tb .bl-mail-preview{margin-top:20px;padding:16px 20px 18px;border-radius:4px;background:#fff;box-shadow:0 10px 30px #10163b10}
.tb .bl-mail-preview-label{color:var(--mute);font-size:13px;font-weight:600}
.tb .bl-mail-preview.is-loading{min-height:128px}
.tb .bl-mail-preview ol{margin:8px 0 0;padding-left:20px;list-style:decimal}
.tb .bl-mail-preview li{margin:6px 0 0;padding-left:3px;color:var(--ink);font-size:15.5px;line-height:1.4}
.tb .bl-mail-preview li::marker{color:var(--mute);font-size:13px}
.tb .bl-mail-preview a{color:var(--ink);font-weight:600;text-decoration:none}
.tb .bl-mail-preview a:hover{color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.tb .hp-signup{margin-top:20px}
.tb .hp-form{display:flex;gap:8px}
.tb .hp-input{flex:1;min-width:0;height:52px;padding:0 16px;border:0;border-radius:10px;box-shadow:inset 0 0 0 1.5px #d9dbe2;background:#fff;color:var(--ink);font:inherit;font-size:16px}
.tb .hp-input::placeholder{color:#767884}
.tb .hp-input:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--blue)}
.tb .hp-submit{height:52px;padding:0 22px;border:0;border-radius:10px;background:var(--blue);color:#fff;font:inherit;font-size:15.5px;font-weight:600;white-space:nowrap;cursor:pointer;transition:background-color .15s ease}
.tb .hp-submit:hover{background:var(--blue-dark)}
.tb .hp-submit:disabled{opacity:.7;cursor:default}
.tb .hp-msg{margin:10px 0 0;font-size:14px;font-weight:600;line-height:1.4}
.tb .hp-msg.is-error{color:#971111}
.tb .bl-mail-done{margin-top:20px;color:var(--blue);font-size:17px;font-weight:600;line-height:1.4;outline:none}
.tb .bl-mail-foot{margin-top:16px}
.tb .bl-feedlink{color:var(--blue);font-size:15px;font-weight:600;text-decoration:none}
.tb .bl-feedlink:hover{color:var(--blue-dark);text-decoration:underline;text-underline-offset:3px}
.tb .bl-mail-slim{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 16px;padding:20px 24px}
.tb .bl-mail-slim-title{color:var(--ink);font-size:17px;font-weight:600}

/* ---------- BlogCTA: the mid-article pitch for the feed ---------- */
.tb .bl-cta{margin:48px 0;padding:30px 32px 32px;border-radius:6px;background:var(--warm)}
.tb .bl-cta-kicker{display:inline-block;padding:1px 6px;background:var(--yellow);color:var(--ink);font-size:12px;line-height:1.5;letter-spacing:.11em;text-transform:uppercase;font-weight:650}
.tb .bl-cta-title{margin-top:14px;font-size:clamp(25px,2.4vw,32px);line-height:1.1}
.tb .bl-cta-text{margin-top:12px;font-size:17px;line-height:1.6;color:var(--dim);text-wrap:pretty}
.tb .bl-cta .tb-btn{margin-top:20px}

/* ---------- tablets ---------- */
@media (max-width:1000px){
  .tb .tb-row{grid-template-columns:132px minmax(0,1fr) 168px;gap:6px 28px}
  .tb .tb-list.is-compact .tb-row{grid-template-columns:132px minmax(0,1fr)}
}
@media (max-width:860px){
  .tb .tb-mast{grid-template-columns:minmax(0,1fr)}
  .tb .tb-mast-side{padding-bottom:0;max-width:600px}
  .tb .tb-lead{grid-template-columns:minmax(0,1fr)}
  .tb .tb-lead-img{aspect-ratio:16/9}
}

/* ---------- phones ---------- */
@media (max-width:720px){
  .tb .tb-wrap{width:calc(100% - 40px)}
  .tb .tb-row,.tb .tb-list.is-compact .tb-row{grid-template-columns:minmax(0,1fr) 92px;grid-template-areas:"meta meta" "text img";gap:10px 18px;padding:24px 0}
  .tb .tb-list.is-compact .tb-row{grid-template-areas:"meta meta" "text text"}
  .tb .tb-row-meta{grid-area:meta;flex-direction:row;flex-wrap:wrap;align-items:baseline;gap:2px 14px;padding-top:0}
  .tb .tb-row-text{grid-area:text}
  .tb .tb-row-img{grid-area:img;aspect-ratio:1}
  .tb .tb-row-title{font-size:23px}
  .tb .tb-row-ex{font-size:15.5px}
  .tb .tb-hero{width:100%;border-radius:0;aspect-ratio:16/10}
  .tb .tb-toc{padding:20px 20px 22px}
  .tb .tb-toc ol{columns:1}
  ${P} p${NP}{font-size:18px}
  ${P} li${NP}{font-size:17.5px}
  .tb .bl-mail,.tb .bl-cta{margin:40px 0;padding:24px 20px 24px}
  .tb .tb-end .bl-mail{padding:0}
  .tb .bl-mail-slim{padding:18px 20px}
}
@media (max-width:520px){
  .tb .tb-wrap,.tb .tb-col,${STATIC}>div{width:calc(100% - 32px)}
  .tb .hp-form{display:grid;grid-template-columns:minmax(0,1fr)}
  .tb .hp-input,.tb .hp-submit{width:100%;height:50px}
  .tb .tb-row-img{display:none}
  .tb .tb-row{grid-template-areas:"meta meta" "text text"}
  .tb .tb-topics ul{gap:4px 22px}
  .tb .tb-topics a{font-size:15px}
  .tb .tb-index-head{flex-direction:column;gap:2px}
  .tb .bl-mail,.tb .bl-cta{margin-inline:-4px;padding:22px 18px}
}
@media (prefers-reduced-motion:reduce){.tb *{transition:none!important}}
`;
