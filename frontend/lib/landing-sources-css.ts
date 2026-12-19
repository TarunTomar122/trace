/**
 * The homepage's "How Trace works" example (components/feed-v2/LandingSourcesSample.tsx):
 * an upright browser window that switches between Trace's summary and the five
 * original headlines. Every rule sits under `.tl .lss` (two classes, so the
 * page's element rules such as `.tl h3` and `.tl a` never win), and uses the
 * page's --ink, --blue, --dim and --serif from lib/trace-landing-css.ts.
 *
 * The two panes share one grid cell, so the window keeps its height when it
 * switches. Below 541px the hidden pane is removed instead, to keep the page short.
 */
export const LANDING_SOURCES_CSS = `
.tl .lss{--lss-tint:#e4e9ff;--lss-mark:#fff093;min-width:0}
.tl .lss-window{width:100%;min-width:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 1px 2px #10163b0f,0 18px 48px #10163b14;container-type:inline-size}

.tl .lss-tabs{display:flex;align-items:flex-end;gap:4px;padding:9px 10px 0;background:var(--lss-tint);overflow:hidden}
.tl .lss-tab{display:flex;align-items:center;gap:7px;flex:1 1 0;min-width:0;max-width:168px;height:34px;padding:0 10px;border-radius:9px 9px 0 0;font-size:12.5px;font-weight:550;color:#4b4f60;white-space:nowrap;overflow:hidden;background:#ffffff73;transition:max-width .45s cubic-bezier(.3,.7,.2,1),padding .45s cubic-bezier(.3,.7,.2,1),opacity .3s,margin .45s}
.tl .lss-tab img{width:16px;height:16px;flex:none;border-radius:4px}
.tl .lss-tab-name{min-width:0;overflow:hidden;text-overflow:ellipsis}
.tl .lss-x{margin-left:auto;flex:none;color:#8a8ea0;font-size:14px;line-height:1}
.tl .lss-tab-trace,.tl .lss[data-view=sources] .lss-tab-src:nth-child(2){background:#fff;color:var(--ink)}
.tl .lss-tab-trace{font-weight:650}
.tl .lss[data-view=summary] .lss-tab-src,.tl .lss[data-view=sources] .lss-tab-trace{max-width:0;padding-inline:0;opacity:0}
.tl .lss[data-view=summary] .lss-tab-src{margin-left:-4px}
.tl .lss[data-view=sources] .lss-tab-trace{margin-right:-4px}
.tl .lss-closed{margin-left:auto;align-self:center;padding:0 4px 9px 10px;flex:none;font-size:12px;font-weight:550;color:#5d6173;white-space:nowrap;transition:opacity .3s .15s}
.tl .lss[data-view=sources] .lss-closed{opacity:0;max-width:0;padding-inline:0;overflow:hidden;transition-delay:0s}
.tl .lss[data-view=summary] .lss-tab-trace{max-width:200px}

.tl .lss-mono{display:inline-grid;place-items:center;flex:none;width:19px;height:19px;border-radius:5px;background:#eceef3;color:#2b2e3a;font:700 11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;font-style:normal}

.tl .lss-panes{display:grid;padding:clamp(22px,3vw,44px)}
.tl .lss-pane{grid-area:1/1;min-width:0;transition:opacity .3s,transform .35s cubic-bezier(.3,.7,.2,1),visibility 0s}
.tl .lss-pane[inert]{opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .2s,transform .2s,visibility 0s .2s}
.tl .lss-summary{display:flex;flex-direction:column;justify-content:center}

.tl .lss-meta{margin:0 0 14px;font-size:12px;line-height:1.5;letter-spacing:.1em;text-transform:uppercase;font-weight:650;color:var(--ink)}
.tl .lss-meta span{background:var(--lss-mark);padding:1px 5px}
.tl .lss-title{font:500 clamp(29px,2.7vw,44px)/1.1 var(--serif);letter-spacing:-.022em;text-wrap:balance;overflow-wrap:anywhere;margin:0}
.tl .lss-text{margin:14px 0 22px;font-size:clamp(16px,1.25vw,19px);line-height:1.55;color:var(--dim);text-wrap:pretty}
.tl .lss-byline{margin:0;display:flex;align-items:center;gap:10px;font-size:13px;line-height:1.4;color:var(--dim)}
.tl .lss-stack{display:flex;flex:none}
.tl .lss-stack .lss-mono{box-shadow:0 0 0 2px #fff;border-radius:50%}
.tl .lss-stack .lss-mono+.lss-mono{margin-left:-3px}

.tl .lss-reports ol{list-style:none;margin:0;padding:0;display:grid;gap:clamp(12px,1.05vw,17px)}
.tl .lss-reports a{display:grid;gap:4px;color:var(--ink)}
.tl .lss-outlet{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--dim)}
.tl .lss-hl{font:500 clamp(17px,1.35vw,21px)/1.25 var(--serif);letter-spacing:-.012em;text-wrap:pretty;overflow-wrap:anywhere;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px;text-decoration-thickness:1px;transition:color .15s,text-decoration-color .15s}
.tl .lss-hl mark{background:linear-gradient(transparent 55%,var(--lss-mark) 55%);color:inherit;padding:0 1px}
.tl .lss-reports a:hover .lss-hl{color:var(--blue);text-decoration-color:currentColor}

@container (max-width:460px){
.tl .lss-tab-src:not(:nth-child(2)) .lss-tab-name,.tl .lss-tab-src:not(:nth-child(2)) .lss-x{display:none}
.tl .lss-tab-src:not(:nth-child(2)){flex:none;max-width:38px;justify-content:center;padding-inline:9px}
}
@media(max-width:540px){
.tl .lss-panes{padding:22px 20px 24px}
.tl .lss-pane[inert]{display:none}
}
@media(max-width:360px){.tl .lss-tabs{padding-inline:6px}}
@media(prefers-reduced-motion:reduce){.tl .lss *{transition:none!important}}
`;
