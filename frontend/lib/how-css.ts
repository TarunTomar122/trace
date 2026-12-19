/**
 * /how-it-works on top of EDITORIAL_CSS (lib/editorial-pages-css.ts): the three
 * making-of steps beside one real grouped story, then ranking and the places
 * Trace is read. Scoped to `.ed.hw`.
 */
export const HOW_CSS = `
.ed.hw .hw-example{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:7%;align-items:center}
.ed.hw .hw-steps{margin-top:clamp(28px,3vw,48px);display:grid;gap:clamp(24px,2.4vw,36px)}
.ed.hw .hw-steps li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(16px,1.6vw,26px);align-items:start}
.ed.hw .hw-num{font:500 clamp(44px,3.6vw,64px)/.9 var(--serif);color:var(--blue);min-width:.7em}
.ed.hw .hw-steps h3{font-size:clamp(22px,1.7vw,28px)}
.ed.hw .hw-steps .body{margin-top:8px;max-width:30em}
.ed.hw .hw-sample{margin:12px 2%}
.ed.hw .hw-sample h3{margin-top:16px;font-size:clamp(28px,2.4vw,42px)}
.ed.hw .hw-sample .body{margin-top:14px}
.ed.hw .hw-src-head{margin-top:clamp(22px,2vw,30px);font-size:13px;font-weight:650;color:var(--ink)}
.ed.hw .hw-sources{margin-top:6px;display:grid}
.ed.hw .hw-sources a{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:4px 14px;padding:9px 0;font-size:15px;line-height:1.4}
.ed.hw .hw-sources b{font-weight:650;color:var(--ink)}
.ed.hw .hw-sources span:not(.sr-only){color:var(--blue)}
.ed.hw .hw-sources a:hover span:not(.sr-only){text-decoration:underline;text-underline-offset:3px}
.ed.hw .hw-rank{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:7%;align-items:start}
.ed.hw .hw-rank .lede{margin-top:20px}
.ed.hw .hw-ways-title{font-size:clamp(24px,2vw,32px);margin-bottom:clamp(20px,2vw,30px)}
.ed.hw .hw-ways ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,3vw,44px) 7%}
.ed.hw .hw-ways h4{margin:0;font-size:17px;font-weight:650;line-height:1.3}
.ed.hw .hw-ways li p{margin:6px 0 10px;color:var(--dim);line-height:1.55;font-size:15.5px;text-wrap:pretty}
.ed.hw .hw-ways .tlink{font-size:15px}
@media(max-width:990px){
.ed.hw .hw-example,.ed.hw .hw-rank{grid-template-columns:minmax(0,1fr);gap:48px}
.ed.hw .hw-sample{margin:0 3% 12px}
}
@media(max-width:540px){
.ed.hw .hw-ways ul{grid-template-columns:minmax(0,1fr)}
.ed.hw .hw-sources a{grid-template-columns:minmax(0,1fr);gap:2px}
.ed.hw .hw-sample{margin-inline:1%}
}
`;
