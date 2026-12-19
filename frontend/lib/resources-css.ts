/**
 * /resources on top of EDITORIAL_CSS (lib/editorial-pages-css.ts): a start-here
 * list beside the hero, then every section as a plain column of links on the
 * periwinkle wash. Scoped to `.ed.rs`.
 */
export const RESOURCES_CSS = `
.ed.rs .rs-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:7%;align-items:end}
.ed.rs .rs-start-title{font-size:clamp(24px,2vw,32px);margin-bottom:clamp(18px,2vw,26px)}
.ed.rs .rs-start ol{display:grid;gap:22px}
.ed.rs .rs-start li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:start}
.ed.rs .rs-n{font:500 clamp(36px,2.8vw,48px)/.9 var(--serif);color:var(--blue);min-width:.7em}
.ed.rs .rs-start-link{font-size:17px;font-weight:650;line-height:1.35;color:var(--ink)}
.ed.rs .rs-start-link:hover{color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.ed.rs .rs-start p{margin-top:4px;color:var(--dim);font-size:15px;line-height:1.5}
.ed.rs .rs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(48px,5vw,80px) 6%}
.ed.rs .rs-section h2{font-size:clamp(30px,2.6vw,44px)}
.ed.rs .rs-section .body{margin-top:10px;font-size:15.5px}
.ed.rs .rs-section ul{margin-top:18px;display:grid;gap:4px}
.ed.rs .rs-section a{display:block;padding:6px 0;font-size:16px;font-weight:600;line-height:1.4;color:var(--blue)}
.ed.rs .rs-section a:hover{color:var(--blue-dark);text-decoration:underline;text-underline-offset:3px}
.ed.rs .rs-end{max-width:none}
.ed.rs .rs-end h2{max-width:14em}
.ed.rs .rs-end .lede{margin-top:18px}
@media(max-width:990px){
.ed.rs .rs-hero{grid-template-columns:minmax(0,1fr);gap:48px}
.ed.rs .rs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:620px){
.ed.rs .rs-grid{grid-template-columns:minmax(0,1fr);gap:44px}
}
`;
