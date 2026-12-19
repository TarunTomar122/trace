/**
 * The homepage (components/feed-v2/LandingScreen.tsx), ported from the
 * approved mockup design/trace-landing.html. Every rule is scoped to `.tl`,
 * the page's root, which also carries HOME_FONT_VARS (--font-hp-serif is the
 * mockup's "Trace" serif: the same Roboto Serif Display files).
 *
 * The page-wide basics here (.wrap, .block, .label, h1-h3, em, small,
 * the button/link reset) also style the `showcase` slot (sponsor credit and
 * #edition), whose own rules live with that component.
 */
export const TRACE_LANDING_CSS = `
.tl{--ink:#121317;--blue:#1636c8;--dim:#535663;--pale:#f3f5ff;--serif:var(--font-hp-serif),Georgia,serif;font:16px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--ink);background:#fff;overflow-x:clip}
.tl *{box-sizing:border-box}
.tl button,.tl input{appearance:none;font:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
.tl a{color:inherit;text-decoration:none}
.tl button,.tl a,.tl summary{cursor:pointer}
.tl :focus-visible{outline:3px solid #8fa5fa;outline-offset:4px}
.tl h1,.tl h2,.tl h3,.tl p,.tl blockquote,.tl figure{margin:0}
.tl h1,.tl h2,.tl h3{font-family:var(--serif);font-weight:500;line-height:1.04;letter-spacing:-.022em;text-wrap:balance;overflow-wrap:anywhere}
.tl h1{font-size:clamp(66px,7.8vw,134px);font-weight:700;letter-spacing:-.035em;word-spacing:.045em}
.tl em{font-family:'Times New Roman',serif;font-style:italic;color:var(--blue);font-weight:400;letter-spacing:-.065em}
.tl h1 em,.tl h2 em{margin-right:.105em;margin-left:.025em}
.tl h2{font-size:clamp(46px,4.7vw,80px)}
.tl h3{font-size:clamp(27px,2.35vw,42px);line-height:1.1}
.tl .wrap{width:88%;max-width:1500px;margin-inline:auto}
.tl figcaption,.tl .guide,.tl .hp-form{display:flex;align-items:center}

.tl summary:hover{color:var(--blue)}

.tl .hero{text-align:center;padding-top:clamp(36px,5vw,96px)}
.tl .pitch{position:relative;z-index:1;padding:0 4%}
.tl .pitch>p{max-width:510px;text-wrap:balance;margin:20px auto 26px;font-size:clamp(18px,1.47vw,24px);line-height:1.45;color:#404350;letter-spacing:-.015em}
.tl .hp-signup{max-width:482px;width:100%}
.tl .pitch .hp-signup{margin-inline:auto}
.tl .hp-form{gap:7px;width:100%}
.tl .hp-input{flex:1;padding:0 18px;box-shadow:inset 0 0 0 1.5px #d9dbe2;background:#fff;border-radius:10px;height:54px;width:100%;font-size:16px}
.tl .hp-input::placeholder{color:#767884}
.tl .hp-submit{border-radius:10px;background:var(--blue);color:#fff;font-weight:600;height:54px;padding:0 23px;white-space:nowrap}
.tl .hp-submit:hover{background:#0d258f}
.tl .hp-submit[aria-disabled=true]{opacity:.7;cursor:default}
.tl .hp-msg{margin:12px 0 0;font-size:14px;font-weight:600;line-height:1.4;text-wrap:balance}
.tl .hp-msg:empty{display:none}
.tl .hp-msg.is-ok{color:var(--blue)}
.tl .hp-msg.is-error{color:#971111}
.tl small{display:block;font-size:13px;color:#676976;margin-top:13px}
.tl small a{text-decoration:underline;text-underline-offset:2px}
.tl .view{position:relative;width:100%;pointer-events:none;margin-top:-6vw}
.tl .view img{width:100%;display:block;height:clamp(240px,25vw,510px);max-width:none}
.tl .methods a,.tl .copy button,.tl .guide a,.tl .faq a,.tl figcaption a{color:var(--blue);font-weight:600}
.tl .methods a:hover,.tl .copy button:hover,.tl .faq a:hover,.tl figcaption a:hover{color:#0d258f}
.tl .block{padding-block:clamp(64px,7vw,120px)}
.tl .label{font-size:12px;line-height:1.5;letter-spacing:.115em;text-transform:uppercase;font-weight:650;color:var(--blue);margin-bottom:12px}
.tl .wash{background:var(--pale)}
.tl .how,.tl .faq,.tl .end{display:grid;grid-template-columns:4fr 5fr;gap:8%;align-items:center}
.tl .copy p,.tl .methods p,.tl .faq p{line-height:1.55;color:var(--dim);margin:14px 0 19px;text-wrap:pretty}
.tl .copy p{font-size:clamp(16px,1.3vw,20px)}
.tl .ways h2{text-align:center;margin-bottom:50px}
.tl .methods{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:52px 5%}
.tl .methods article{display:grid;align-items:center;grid-template-columns:36% 1fr;gap:4%}
.tl .methods p{margin:8px 0 12px}
.tl .methods svg{width:100%;height:auto;display:block}
.tl .faq{align-items:start;grid-template-columns:3fr 5fr}
.tl details{padding:13px 0}
.tl summary{font:500 clamp(23px,2vw,32px)/1.18 var(--serif);list-style:none;display:flex;gap:15px;justify-content:space-between;align-items:center}
.tl summary::-webkit-details-marker{display:none}
.tl summary:after{content:'+';font:400 24px Arial,sans-serif;color:var(--blue)}
.tl details[open] summary:after{content:'\\2212'}
.tl .faq details p{margin-bottom:0}
.tl .guide{margin-top:24px;gap:15px 24px;flex-wrap:wrap;font-size:14px}
.tl .end{grid-template-columns:1.15fr 1fr}
.tl .invite h2{margin-bottom:25px}
.tl blockquote{font:500 clamp(23px,2vw,34px)/1.24 var(--serif);text-wrap:pretty}
.tl figcaption{margin-top:20px;gap:13px;font-size:14px}
.tl figcaption img{border-radius:50%;object-fit:cover}

@media(max-width:990px){
.tl .wrap{width:91%}
.tl .methods article{display:block}.tl .methods svg{width:144px;margin-bottom:12px}.tl .methods{gap:35px 6%}
.tl .end,.tl .how,.tl .faq{gap:6%}.tl .end{grid-template-columns:1fr 1fr}.tl .end .hp-form{flex-wrap:wrap}.tl .end .hp-input{flex:auto}.tl .end .hp-submit{width:100%}

.tl .view{margin-top:-30px}
}
@media(max-width:720px){

.tl .view{overflow:clip;margin-top:-8px}.tl .view img{width:132%;margin-left:-16%;height:clamp(167px,40vw,260px)}
.tl .how,.tl .end,.tl .faq{grid-template-columns:minmax(0,1fr);gap:32px}
.tl .end .hp-form{flex-wrap:nowrap}.tl .end .hp-input{flex:1}.tl .end .hp-submit{width:auto}
.tl .label{font-size:11px}
.tl .faq>div:first-child p{margin:8px 0 0}.tl .faq{gap:12px}
.tl h1{font-size:10.6vw}

}
@media(max-width:540px){
.tl .wrap{width:90%}.tl .hero{padding-top:30px}.tl .pitch{padding-inline:5%}
.tl h1{font-size:clamp(56px,15.2vw,76px);line-height:1.02;text-wrap:balance}
.tl .pitch>p{font-size:17px;margin:16px auto 23px}
.tl .hp-input,.tl .hp-submit{height:48px;padding:0 12px}.tl .hp-submit{font-size:14px}.tl small{font-size:12px}
.tl .view{margin-top:4px}
.tl h2{font-size:41px}.tl .block{padding-block:52px}
.tl .methods{grid-template-columns:minmax(0,1fr);gap:32px}.tl .ways h2{text-align:left;margin-bottom:34px}
.tl .methods article{display:grid;grid-template-columns:29% 1fr}.tl .methods svg{width:100%;margin:0}.tl .methods p{font-size:15px}
.tl .end{gap:42px}
}
@media(max-width:370px){.tl .hp-form,.tl .end .hp-form{display:grid;grid-template-columns:minmax(0,1fr)}.tl .methods article{display:block}.tl .methods svg{width:100px}}

@media(min-width:991px){.tl .view{margin-top:max(-1.7vw,-32px)}.tl .hero{padding-top:clamp(44px,4vw,85px)}}
@media(max-width:720px){.tl .view{margin-top:0}}
@media(min-width:721px) and (max-width:990px){.tl .view{margin-top:-10px}}
@media(min-width:991px) and (max-width:1120px){.tl .end .hp-form{display:grid;grid-template-columns:1fr}}
`;
