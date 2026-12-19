/**
 * The /brief pages (archive, one edition, customize) in the homepage's
 * language (lib/trace-landing-css.ts): a wide white page, the display serif
 * for headlines, an ink sans for reading, cobalt for links and labels,
 * periwinkle for the subscribe band and preview, and yellow only for the
 * "Story of the day" mark. Every rule is scoped to `.bp`, the pages' root,
 * which also carries HOME_FONT_VARS (--font-hp-serif). The header and footer
 * style themselves.
 */
export const BRIEF_PAPER_CSS = `
.bp{--ink:#121317;--text:#363944;--dim:#5b5e6a;--blue:#1636c8;--blue-deep:#0d258f;--peri:#ecf0ff;--pale:#f3f5ff;--yellow:#fff093;--line:#e4e6ee;--ph:#eef1fb;--serif:var(--font-hp-serif),Georgia,'Times New Roman',serif;
  font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:var(--ink);background:#fff;overflow-x:clip}
:root:has(.bp){scroll-padding-top:76px}
@media (prefers-reduced-motion:no-preference){:root:has(.bp-toc){scroll-behavior:smooth}}
.bp *,.bp *::before,.bp *::after{box-sizing:border-box}
.bp :where(h1,h2,h3,p,ol,ul,li,figure,fieldset,legend){margin:0;padding:0}
.bp :where(ol,ul){list-style:none}
.bp :where(a){color:inherit;text-decoration:none}
.bp :where(button,input){appearance:none;font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;min-width:0}
.bp :where(button,summary){cursor:pointer}
.bp :where(img){max-width:100%}
.bp :where(a,button,summary,input):focus-visible{outline:3px solid #8fa5fa;outline-offset:3px;border-radius:4px}
.bp :where(h1,h2,h3){font-family:var(--serif);font-weight:500;line-height:1.06;letter-spacing:-.022em;text-wrap:balance;overflow-wrap:anywhere}
.bp em{font-family:'Times New Roman',serif;font-style:italic;font-weight:400;color:var(--blue);letter-spacing:-.05em;margin-right:.08em}
.bp .bp-wrap{width:min(1320px,calc(100% - 32px));margin-inline:auto}
.bp .bp-label{font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue)}
.bp .bp-label a:hover{color:var(--blue-deep)}
.bp .bp-link{color:var(--blue);font-weight:600}
.bp .bp-link:hover{color:var(--blue-deep);text-decoration:underline;text-underline-offset:3px}
.bp .bp-dateline{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;font-size:15px;color:var(--dim)}
.bp .bp-dateline time{color:var(--ink);font-weight:600}
.bp .bp-dateline a{color:var(--blue);font-weight:600}
.bp .bp-dateline a:hover{color:var(--blue-deep)}
.bp .bp-dot{color:#b5b8c4}

/* the site's email form (LandingHeroSignup), as on the homepage */
.bp .hp-signup{width:100%;max-width:500px}
.bp .hp-form{display:flex;align-items:center;gap:7px;width:100%}
.bp .hp-input{flex:1;width:100%;height:52px;padding:0 16px;border-radius:10px;background:#fff;box-shadow:inset 0 0 0 1.5px #d6d9e2;font-size:16px}
.bp .hp-input::placeholder{color:#737683}
.bp .hp-input:focus-visible{outline:0;box-shadow:inset 0 0 0 2px var(--blue)}
.bp .hp-submit{flex:none;height:52px;padding:0 22px;border-radius:10px;background:var(--blue);color:#fff;font-weight:600;white-space:nowrap}
.bp .hp-submit:hover{background:var(--blue-deep)}
.bp .hp-submit[aria-disabled=true]{opacity:.7;cursor:default}
.bp .hp-msg{margin-top:10px;font-size:14px;font-weight:600;line-height:1.4;text-wrap:balance}
.bp .hp-msg:empty{display:none}
.bp .hp-msg.is-ok{color:var(--blue)}
.bp .hp-msg.is-error{color:#971111}
.bp .hp-fine{display:flex;align-items:flex-start;gap:6px;margin-top:10px;font-size:13px;line-height:1.4;color:var(--dim)}
.bp .hp-fine svg{flex:none;margin-top:1px;color:var(--blue)}
.bp .hp-fine a,.bp .bp-fine a{text-decoration:underline;text-underline-offset:2px}
.bp .bp-fine{display:block;margin-top:12px;font-size:13px;line-height:1.45;color:var(--dim)}

/* ---------- archive (/brief) ---------- */
.bp .bp-nameplate{padding:clamp(40px,6vw,104px) 0 clamp(48px,6vw,96px);display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:28px 7%;align-items:end}
.bp .bp-nameplate h1{font-size:clamp(58px,8vw,132px);font-weight:700;letter-spacing:-.035em;line-height:.98;margin-top:14px}
.bp .bp-dek{margin-top:22px;max-width:30ch;font-size:clamp(18px,1.5vw,23px);line-height:1.45;color:var(--text);letter-spacing:-.012em;text-wrap:pretty}
.bp .bp-sub-title{font:500 clamp(24px,2vw,30px)/1.15 var(--serif);letter-spacing:-.015em;margin-bottom:16px}
.bp .bp-sub-more{margin-top:18px;font-size:15px;color:var(--text);line-height:1.45}

.bp .bp-front{padding-bottom:clamp(64px,8vw,128px)}
.bp .bp-front-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px;padding-bottom:28px;margin-bottom:clamp(28px,3vw,44px);border-bottom:1px solid var(--line)}
.bp .bp-front-head h2{font-size:clamp(38px,4.2vw,68px);margin-top:8px}
.bp .bp-front-head h2 a:hover{color:var(--blue)}
.bp .bp-front-grid:has(>.bp-lead:only-child){grid-template-columns:minmax(0,720px)}
.bp .bp-front-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(32px,5vw,88px);align-items:start}
.bp .bp-lead-img{display:block;width:100%;aspect-ratio:1.75;object-fit:cover;object-position:center 28%;border-radius:12px;background:var(--ph);margin-bottom:22px}
.bp .bp-lead h3{font-size:clamp(32px,3vw,50px);line-height:1.06}
.bp .bp-lead h3 a:hover{color:var(--blue)}
.bp .bp-lead-sum{margin-top:16px;max-width:60ch;font-size:clamp(17px,1.25vw,19px);line-height:1.6;color:var(--text);text-wrap:pretty}
.bp .bp-also-title{font-size:14px;font-weight:650;color:var(--dim);margin-bottom:6px}
.bp .bp-also ol{counter-reset:also 1}
.bp .bp-also li{counter-increment:also;display:grid;grid-template-columns:34px minmax(0,1fr);gap:4px;padding:12px 0}
.bp .bp-also li::before{content:counter(also);font:500 22px/1.15 var(--serif);color:var(--blue)}
.bp .bp-also li a{font-size:17px;line-height:1.38;font-weight:550;text-wrap:pretty}
.bp .bp-also li a:hover{color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.bp .bp-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:10px;background:var(--blue);color:#fff;font-weight:600;font-size:15.5px;white-space:nowrap}
.bp .bp-btn:hover{background:var(--blue-deep)}
.bp .bp-btn:disabled{opacity:.45;cursor:default}
.bp .bp-btn-soft{background:var(--peri);color:var(--blue)}
.bp .bp-btn-soft:hover{background:#e0e7ff;color:var(--blue-deep)}
.bp .bp-also-cta{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.bp .bp-empty{padding:0 0 120px;max-width:40ch;font-size:18px;line-height:1.5;color:var(--text)}

.bp .bp-archive{padding-bottom:clamp(72px,8vw,136px)}
.bp .bp-archive-head{margin-bottom:clamp(24px,3vw,44px)}
.bp .bp-archive-head h2{font-size:clamp(40px,4.2vw,68px);margin-top:8px}
.bp .bp-month{display:grid;grid-template-columns:minmax(150px,1fr) minmax(0,3.2fr);gap:12px 5%;padding-top:clamp(28px,3vw,44px)}
.bp .bp-month + .bp-month{margin-top:clamp(16px,2vw,28px);border-top:1px solid var(--line)}
.bp .bp-month h3{font-size:clamp(26px,2.2vw,34px);line-height:1.1}
.bp .bp-day{display:grid;grid-template-columns:150px minmax(0,1fr) 132px;gap:24px;align-items:center;padding:14px 0}
.bp .bp-day.no-img{grid-template-columns:150px minmax(0,1fr)}
.bp .bp-day-date{font-size:14px;line-height:1.35;color:var(--dim)}
.bp .bp-day-date b{display:block;color:var(--ink);font-weight:650;font-size:15px}
.bp .bp-day-title{display:block;font:500 clamp(21px,1.6vw,26px)/1.18 var(--serif);letter-spacing:-.012em;text-wrap:pretty;overflow-wrap:anywhere}
.bp .bp-day-more{display:block;margin-top:5px;font-size:14px;color:var(--dim)}
.bp .bp-day:hover .bp-day-title{color:var(--blue)}
.bp .bp-day-img{width:132px;aspect-ratio:1.6;object-fit:cover;border-radius:8px;background:var(--ph)}
.bp .bp-older{margin-top:clamp(36px,4vw,56px);font-size:15px;color:var(--text)}

/* ---------- one edition (/brief/[date]) ---------- */
.bp .bp-ed-layout{display:block;padding-top:clamp(36px,5vw,80px)}
.bp .bp-ed{max-width:720px;margin-inline:auto;min-width:0}
.bp .bp-ed-head h1{font-size:clamp(44px,5.6vw,84px);font-weight:700;letter-spacing:-.032em;line-height:1;margin:12px 0 18px}
.bp .bp-ed-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;margin-top:22px;padding:14px 0;border-block:1px solid var(--line)}
.bp .bp-ed-invite{font-size:15px;color:var(--text)}
.bp .bp-share{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px;font-size:15px}
.bp .bp-share-label{color:var(--dim)}
.bp .bp-share-item{min-height:32px;display:inline-flex;align-items:center;color:var(--blue);font-weight:600}
.bp .bp-share-item:hover{color:var(--blue-deep);text-decoration:underline;text-underline-offset:3px}
@media (min-width:640px){.bp .bp-share-more{display:none}}

.bp .bp-stories{margin-top:clamp(26px,2.4vw,36px)}
.bp .bp-stories>li{scroll-margin-top:12px}
.bp .bp-stories>li+li{margin-top:clamp(30px,2.6vw,40px)}
.bp .bp-story-kicker{margin-bottom:10px}
.bp .bp-story-kicker.is-lead{font:500 22px/1.25 var(--serif);letter-spacing:-.01em;text-transform:none;color:var(--ink)}
.bp .bp-story-kicker.is-lead span{background:var(--yellow);padding:1px 6px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.bp .bp-story-img{display:block;width:100%;aspect-ratio:1.75;object-fit:cover;object-position:center 28%;border-radius:12px;background:var(--ph);margin-bottom:22px}
.bp .bp-story-title{font-size:clamp(28px,2.5vw,38px);line-height:1.1}
.bp .bp-stories>li:first-child .bp-story-title{font-size:clamp(32px,3.2vw,48px);line-height:1.06}
.bp .bp-story-title a:hover{color:var(--blue)}
.bp .bp-story-body{margin-top:14px;font-size:18px;line-height:1.62;color:var(--text);text-wrap:pretty;overflow-wrap:break-word}
.bp .bp-story-body+.bp-story-body{margin-top:12px}
.bp .bp-story-body strong{font-weight:650;color:var(--ink)}
.bp .bp-source{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-top:18px;font-size:14.5px;color:var(--dim)}
.bp .bp-source a{font-weight:600;color:var(--ink)}
.bp .bp-source a:hover{color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.bp .bp-source .bp-count{color:var(--blue)}
.bp .bp-favs{display:inline-flex;align-items:center}
.bp .bp-favs img{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #fff;box-shadow:0 0 0 1px var(--line);object-fit:contain}
.bp .bp-favs img+img{margin-left:-7px}

/* contents: a sticky column on wide screens, a "Jump to a story" list on smaller ones */
.bp .bp-toc-col,.bp .bp-rail-col{display:none}
.bp .bp-toc-title{font:500 22px/1.1 var(--serif);letter-spacing:-.015em;margin-bottom:10px}
.bp .bp-toc-label{margin:14px 0 4px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim)}
.bp .bp-toc-link{display:grid;grid-template-columns:24px minmax(0,1fr);gap:2px;padding:4px 0;font-size:14px;line-height:1.35;color:var(--text);transition:color .15s ease}
.bp .bp-toc-link:hover{color:var(--ink)}
.bp .bp-toc-link[aria-current=true]{color:var(--blue);font-weight:600}
.bp .bp-toc-n{font-variant-numeric:tabular-nums;color:#8a8d99}
.bp .bp-toc-link[aria-current=true] .bp-toc-n{color:inherit}
.bp .bp-toc-t{overflow-wrap:anywhere}
.bp .bp-jump{margin-top:28px;border-radius:10px;background:var(--pale)}
.bp .bp-jump summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:50px;padding:0 18px;font-weight:600;list-style:none}
.bp .bp-jump summary::-webkit-details-marker{display:none}
.bp .bp-jump summary::after{content:'+';font:400 24px/1 Arial,sans-serif;color:var(--blue)}
.bp .bp-jump[open] summary::after{content:'\\2212'}
.bp .bp-jump>ol{padding:0 18px 14px}
.bp .bp-jump-label{margin:12px 0 2px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim)}
.bp .bp-jump a{display:grid;grid-template-columns:26px minmax(0,1fr);gap:2px;padding:8px 0;font-size:15.5px;line-height:1.38}
.bp .bp-jump a:hover{color:var(--blue)}
@media (min-width:1100px){
  .bp .bp-ed-layout{display:grid;grid-template-columns:200px minmax(0,720px);justify-content:center;column-gap:clamp(48px,5vw,80px);align-items:start}
  .bp .bp-ed{margin:0}
  .bp .bp-toc-col{display:block;grid-column:1;grid-row:1;align-self:stretch;padding-top:6px}
  .bp .bp-jump{display:none}
}
/* Sticky only where the whole list fits on screen: never a scrolling box inside the page. */
/* Full titles make the list taller: if it outgrows the screen it scrolls on its own, with no visible bar. */
@media (min-width:1100px) and (min-height:760px){.bp .bp-toc{position:sticky;top:92px;max-height:calc(100vh - 112px);overflow-y:auto;scrollbar-width:none}.bp .bp-toc::-webkit-scrollbar{display:none}}
@media (min-width:1280px){
  .bp .bp-ed-layout{grid-template-columns:200px minmax(0,720px) 250px}
  .bp .bp-rail-col{display:block;grid-column:3;grid-row:1;align-self:stretch;padding-top:6px}
}
@media (min-width:1280px) and (min-height:720px){.bp .bp-rail{position:sticky;top:92px}}
.bp .bp-rail{display:flex;flex-direction:column;gap:22px}
.bp .bp-rail-label{font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--dim);margin-bottom:-12px}
.bp .bp-sponsor{display:flex;flex-direction:column;gap:5px}
.bp .bp-sponsor-head{display:flex;align-items:center;gap:8px;min-width:0}
.bp .bp-sponsor-head img{width:20px;height:20px;border-radius:5px;flex:none}
.bp .bp-sponsor-title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650}
.bp .bp-sponsor-sub{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;line-height:1.45;color:var(--text)}
.bp .bp-sponsor-visit{font-size:14px;font-weight:600;color:var(--blue)}
.bp .bp-sponsor:hover .bp-sponsor-title{color:var(--blue)}
.bp .bp-sponsor:hover .bp-sponsor-visit{text-decoration:underline;text-underline-offset:3px}
.bp .bp-rail-sub{padding:22px 20px;border-radius:14px;background:var(--pale)}
.bp .bp-rail-title{font:500 26px/1.08 var(--serif);letter-spacing:-.015em}
.bp .bp-rail-line{margin:8px 0 16px;font-size:14.5px;line-height:1.45;color:var(--text)}
.bp .bp-rail .hp-form{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.bp .bp-rail .hp-input,.bp .bp-rail .hp-submit{height:46px;width:100%}
.bp .bp-rail .hp-fine{font-size:12.5px}

/* closing band and other editions */
.bp .bp-band{margin-top:clamp(44px,4vw,64px);background:var(--pale)}
.bp .bp-join{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:32px 8%;align-items:center;padding-block:clamp(56px,7vw,112px)}
.bp .bp-join h2{font-size:clamp(40px,4.4vw,72px);margin-top:10px}
.bp .bp-join-sub{margin-top:16px;max-width:36ch;font-size:clamp(17px,1.3vw,20px);line-height:1.5;color:var(--text)}
.bp .bp-join-more{margin-top:22px;max-width:44ch;font-size:15px;line-height:1.55;color:var(--text)}
.bp .bp-pager{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:16px;padding-block:clamp(36px,4vw,56px) clamp(64px,7vw,112px)}
.bp .bp-pager-edge{display:flex;flex-direction:column;gap:2px;font-size:13px;color:var(--dim);min-width:0}
.bp .bp-pager-edge b{font:500 clamp(20px,1.7vw,26px)/1.15 var(--serif);letter-spacing:-.012em;color:var(--ink)}
.bp .bp-pager-edge:hover b{color:var(--blue)}
.bp .bp-pager-next{text-align:right;justify-self:end}

/* ---------- customize (/brief/customize) ---------- */
.bp .cz-head{padding:clamp(40px,6vw,96px) 0 clamp(36px,4vw,64px);max-width:900px}
.bp .cz-head h1{font-size:clamp(54px,7vw,112px);font-weight:700;letter-spacing:-.035em;line-height:.98;margin-top:12px}
.bp .cz-head p{margin-top:20px;max-width:40ch;font-size:clamp(18px,1.4vw,22px);line-height:1.45;color:var(--text);text-wrap:pretty}
.bp .cz{padding-bottom:clamp(72px,8vw,128px)}
.bp .cz-grid{display:grid;gap:56px}
@media (min-width:1024px){.bp .cz-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(56px,6vw,104px);align-items:start}}
.bp .cz-switch-card{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:40px;padding:16px 20px;border-radius:12px;background:var(--pale)}
.bp .cz-switch-title{font-weight:650}
.bp .cz-switch-sub{margin-top:2px;font-size:14.5px;color:var(--text)}
.bp .cz-switch{position:relative;width:48px;height:28px;flex:none;border-radius:999px;background:#8d909c;transition:background-color .15s ease}
.bp .cz-switch[aria-checked=true]{background:var(--blue)}
.bp .cz-switch span{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0a0a0a40;transition:left .15s ease}
.bp .cz-switch[aria-checked=true] span{left:23px}
.bp .cz-set{min-width:0;border:0}
.bp .cz-set+.cz-set{margin-top:52px}
.bp .cz-legend{font:500 clamp(28px,2.4vw,36px)/1.1 var(--serif);letter-spacing:-.018em}
.bp .cz-hint{margin-top:8px;font-size:15.5px;line-height:1.5;color:var(--text);max-width:52ch}
.bp .cz-topics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 28px;margin-top:18px}
.bp .cz-topic{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;align-items:start;padding:12px 10px;margin-inline:-10px;width:calc(100% + 20px);border-radius:10px;text-align:left;transition:background-color .15s ease}
.bp .cz-topic:hover{background:var(--pale)}
.bp .cz-check{display:flex;align-items:center;justify-content:center;width:22px;height:22px;margin-top:1px;border-radius:5px;box-shadow:inset 0 0 0 1.5px #a9acb8;color:#fff;background:#fff}
.bp .cz-topic[aria-pressed=true] .cz-check{background:var(--blue);box-shadow:none}
.bp .cz-topic-name{display:block;font-weight:650}
.bp .cz-topic[aria-pressed=true] .cz-topic-name{color:var(--blue)}
.bp .cz-topic-sub{display:block;margin-top:2px;font-size:14px;line-height:1.4;color:var(--dim)}
.bp .cz-counts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:18px}
.bp .cz-count{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:16px 16px 14px;border-radius:12px;box-shadow:inset 0 0 0 1.5px var(--line);text-align:left;transition:background-color .15s ease,box-shadow .15s ease}
.bp .cz-count:hover{box-shadow:inset 0 0 0 1.5px #b9bdcc}
.bp .cz-count[aria-pressed=true]{background:var(--peri);box-shadow:inset 0 0 0 2px var(--blue)}
.bp .cz-num{font:500 44px/1 var(--serif);letter-spacing:-.02em}
.bp .cz-count[aria-pressed=true] .cz-num{color:var(--blue)}
.bp .cz-count-sub{font-size:14px;line-height:1.35;color:var(--dim)}
.bp .cz-formats{margin-top:14px}
.bp .cz-format{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;align-items:start;padding:12px 10px;margin-inline:-10px;width:calc(100% + 20px);border-radius:10px;text-align:left;transition:background-color .15s ease}
.bp .cz-format:hover{background:var(--pale)}
.bp .cz-radio{width:22px;height:22px;margin-top:1px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #a9acb8;background:#fff}
.bp .cz-format[aria-pressed=true] .cz-radio{box-shadow:inset 0 0 0 6px var(--blue)}
.bp .cz-format[aria-pressed=true] .cz-topic-name{color:var(--blue)}
.bp .cz-actions{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-top:44px}
.bp .cz-ok,.bp .cz-err{font-size:15px;font-weight:600}
.bp .cz-ok{color:var(--blue)}
.bp .cz-err{color:#971111}
.bp .cz-alt{margin-top:52px;padding:26px 24px;border-radius:14px;background:var(--pale)}
.bp .cz-alt-title{font:500 26px/1.1 var(--serif);letter-spacing:-.015em}
.bp .cz-alt-sub{margin:6px 0 16px;font-size:15.5px;line-height:1.5;color:var(--text)}
.bp .cz-elsewhere{margin-top:28px;font-size:15px;line-height:1.55;color:var(--text)}

/* live preview: the email on a periwinkle desk */
.bp .cz-preview-bar{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;margin-bottom:12px;font-size:14.5px}
.bp .cz-preview-label{font-weight:650}
.bp .cz-read{color:var(--dim);white-space:nowrap}
.bp .cz-desk{padding:clamp(14px,2.4vw,32px);border-radius:18px;background:var(--pale)}
.bp .cz-paper{background:#fff;border-radius:10px;box-shadow:0 10px 32px #10163b10;overflow:hidden}
.bp .cz-mailhead{display:flex;align-items:center;gap:12px;padding:20px 22px;border-bottom:1px solid var(--line)}
.bp .cz-mailhead img{width:34px;height:34px;border-radius:8px;flex:none}
.bp .cz-mail-name{font:700 21px/1.1 var(--serif);letter-spacing:-.01em}
.bp .cz-mail-promise{margin-top:2px;font-size:13px;color:var(--dim)}
.bp .cz-paper-title{padding:22px 22px 4px;font:500 30px/1.08 var(--serif);letter-spacing:-.02em}
.bp .cz-paper-body{padding-bottom:16px}
.bp .cz-kicker{padding:22px 22px 0}
.bp .cz-kicker span{font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--blue)}
.bp .cz-section:first-child .cz-kicker span{font:500 18px/1.3 var(--serif);letter-spacing:-.01em;text-transform:none;color:var(--ink);background:var(--yellow);padding:1px 6px}
.bp .cz-story{padding:12px 22px 16px}
.bp .cz-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;font-size:13.5px;color:var(--dim)}
.bp .cz-meta a{color:var(--ink);font-weight:650}
.bp .cz-meta a:hover{text-decoration:underline}
.bp .cz-favs{display:inline-flex}
.bp .cz-favs img{width:18px;height:18px;border:2px solid #fff;border-radius:50%;background:#fff;box-shadow:0 0 0 1px var(--line);object-fit:contain}
.bp .cz-favs img+img{margin-left:-7px}
.bp .cz-title{margin-top:6px;font:500 23px/1.14 var(--serif);letter-spacing:-.014em;overflow-wrap:anywhere}
.bp .cz-title a:hover{color:var(--blue)}
.bp .cz-sum{margin-top:8px;font-size:15px;line-height:1.55;color:var(--text)}
.bp .cz-sum+.cz-sum{margin-top:8px}
.bp .cz-img{display:block;width:100%;aspect-ratio:1.75;margin-top:12px;border-radius:8px;object-fit:cover;background:var(--ph)}
.bp .cz-empty{padding:40px 22px;text-align:center;font-size:15px;line-height:1.5;color:var(--text)}
.bp .cz-more{display:block;width:calc(100% - 44px);min-height:46px;margin:10px 22px 4px;border-radius:10px;background:var(--peri);color:var(--blue);font-weight:600}
.bp .cz-more:hover{background:#e0e7ff}
.bp .cz-note{margin-top:12px;font-size:14px;line-height:1.45;color:var(--text)}
@media (max-width:1023px){.bp .cz-hide-sm{display:none}}
@media (min-width:1024px){.bp .cz-more{display:none}}

/* ---------- smaller screens ---------- */
@media (max-width:960px){
  .bp .bp-nameplate,.bp .bp-front-grid,.bp .bp-join{grid-template-columns:minmax(0,1fr)}
  .bp .bp-nameplate{align-items:start}
  .bp .bp-month{grid-template-columns:minmax(0,1fr);gap:4px}
}
@media (max-width:720px){
  .bp .bp-day,.bp .bp-day.no-img{grid-template-columns:minmax(0,1fr) 96px;gap:4px 16px;padding:14px 0}
  .bp .bp-day.no-img{grid-template-columns:minmax(0,1fr)}
  .bp .bp-day-date{grid-column:1/-1;display:flex;gap:6px;align-items:baseline;font-size:13px}
  .bp .bp-day-date b{display:inline;font-size:13px}
  .bp .bp-day-img{width:96px;grid-row:2;grid-column:2}
  .bp .bp-label{font-size:11px}
  .bp .cz-topics{grid-template-columns:minmax(0,1fr)}
  .bp .bp-story-body{font-size:17px}
  .bp .bp-pager{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .bp .bp-pager-all{grid-column:1/-1;grid-row:2;justify-self:center}
}
@media (max-width:540px){
  .bp .bp-nameplate h1{font-size:clamp(50px,15vw,72px)}
  .bp .hp-input,.bp .hp-submit{height:48px}
  .bp .hp-input{padding:0 12px}
  .bp .hp-submit{padding:0 14px;font-size:15px}
  .bp .bp-story-img,.bp .bp-lead-img{border-radius:10px;margin-bottom:18px}
  .bp .bp-ed-tools{flex-direction:column;align-items:flex-start}
  .bp .cz-counts{gap:8px}
  .bp .cz-count{padding:14px 12px 12px}
  .bp .cz-num{font-size:38px}
  .bp .cz-mailhead,.bp .cz-story,.bp .cz-kicker,.bp .cz-paper-title{padding-left:16px;padding-right:16px}
  .bp .cz-more{width:calc(100% - 32px);margin-inline:16px}
  .bp .cz-paper-title{font-size:26px}
  .bp .cz-alt{padding:22px 18px}
}
@media (max-width:370px){
  .bp .hp-form{display:grid;grid-template-columns:minmax(0,1fr)}
  .bp .bp-day,.bp .bp-day.no-img{grid-template-columns:minmax(0,1fr) 80px}
  .bp .bp-day.no-img{grid-template-columns:minmax(0,1fr)}
  .bp .bp-day-img{width:80px}
  .bp .cz-count-sub{font-size:12.5px}
}
`;
