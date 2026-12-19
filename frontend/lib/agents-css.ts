/**
 * /agents on top of EDITORIAL_CSS (lib/editorial-pages-css.ts). Also styles the
 * page's setup widgets (AgentConnectGuide, CopyPromptCard, AgentAccessManager),
 * which only appear here. Scoped to `.ed.ag`.
 */
export const AGENTS_CSS = `
.ed.ag section[id]{scroll-margin-top:72px}
.ed.ag .ag-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:6%;align-items:center}
.ed.ag .ag-hero h1{font-size:clamp(44px,5.6vw,96px)}
.ed.ag .ag-url{margin-top:clamp(24px,2.6vw,36px);max-width:620px}
.ed.ag .ag-hero-fine{margin-top:12px;font-size:14px;color:var(--dim)}

.ed.ag .ag-urlbox{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 18px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1.5px #d9dbe2,0 10px 30px #10163b0f}
.ed.ag .ag-urlbox code{flex:1;min-width:0;font-size:clamp(14px,1.1vw,16px);font-weight:600;overflow-wrap:anywhere}
.ed.ag .ag-copy{display:inline-flex;align-items:center;gap:7px;flex-shrink:0;min-height:40px;padding:0 15px;border-radius:9px;background:#ecf0ff;color:var(--blue);font-size:14px;font-weight:600;white-space:nowrap}
.ed.ag .ag-copy:hover{background:#e0e7ff}
.ed.ag .ag-copy.on-dark{background:#ffffff14;color:#fff;min-height:34px;padding:0 12px;font-size:13px}
.ed.ag .ag-copy.on-dark:hover{background:#ffffff26}
.ed.ag .ag-urlbox .ag-copy{background:var(--blue);color:#fff;min-height:44px}
.ed.ag .ag-urlbox .ag-copy:hover{background:var(--blue-dark)}

.ed.ag .ag-chat{display:grid;gap:14px;padding:clamp(22px,2.4vw,36px);background:var(--pale);border-radius:20px}
.ed.ag .ag-ask{justify-self:end;max-width:85%;padding:12px 16px;border-radius:16px 16px 4px 16px;background:var(--blue);color:#fff;font-weight:500}
.ed.ag .ag-reply{padding:18px 20px;border-radius:16px 16px 16px 4px;background:#fff;box-shadow:0 8px 24px #10163b0d;line-height:1.55;font-size:15.5px}
.ed.ag .ag-reply p+p{margin-top:10px}
.ed.ag .ag-tool{font-size:12.5px;color:var(--dim)}
.ed.ag .ag-tool code{padding:2px 6px;border-radius:5px;background:var(--yellow);color:var(--ink)}
.ed.ag .ag-cite{font-size:13.5px;color:var(--dim)}
.ed.ag .ag-cite a{color:var(--blue);font-weight:600}
.ed.ag .ag-cite a:hover{text-decoration:underline;text-underline-offset:3px}
.ed.ag .ag-chat figcaption{font-size:13px;color:var(--dim)}

.ed.ag .ag-head{max-width:760px;margin-bottom:clamp(28px,3vw,44px)}
.ed.ag .ag-head .body{margin-top:16px}

.ed.ag .ag-guide{background:#fff;border-radius:20px;padding:clamp(18px,2.4vw,36px);box-shadow:0 14px 42px #10163b0d}
.ed.ag .ag-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:clamp(20px,2.4vw,32px)}
.ed.ag .ag-tabs [role=tab]{min-height:42px;padding:0 16px;border-radius:9px;font-size:15px;font-weight:600;color:var(--dim);background:var(--pale)}
.ed.ag .ag-tabs [role=tab]:hover{color:var(--blue)}
.ed.ag .ag-tabs [role=tab][aria-selected=true]{background:var(--blue);color:#fff}
.ed.ag .ag-tabpanel{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:6%;align-items:start}
.ed.ag .ag-tabpanel[hidden]{display:none}
.ed.ag .ag-tabcopy h3{font-size:clamp(26px,2.2vw,36px)}
.ed.ag .ag-note{margin-top:6px;font-size:14px;color:var(--dim)}
.ed.ag .ag-steplist{margin-top:16px;padding-left:1.3em;list-style:decimal;display:grid;gap:8px;color:var(--ink);line-height:1.55}
.ed.ag .ag-steplist li::marker{color:var(--blue);font-weight:650}
.ed.ag .ag-steptext{margin-top:14px;color:var(--dim)}
.ed.ag .ag-codebar{display:flex;justify-content:flex-end;padding:10px 10px 0}
.ed.ag .ag-codebar+pre{padding-top:6px}
.ed.ag .ag-after{display:block;margin-top:12px;font-size:14.5px;color:var(--dim)}
.ed.ag a.ag-after{color:var(--blue)}

.ed.ag .ag-prompt{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:6%;align-items:start;margin-top:clamp(48px,5vw,80px)}
.ed.ag .ag-prompt h3{font-size:clamp(26px,2.2vw,36px)}
.ed.ag .ag-prompt .body{margin-top:12px}
.ed.ag .ag-prompt .btn{gap:8px;margin-top:22px}

.ed.ag .ag-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7%;align-items:start}
.ed.ag .ag-signin{margin-top:clamp(28px,3vw,44px);display:grid;gap:clamp(20px,2vw,30px)}
.ed.ag .ag-signin li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:start}
.ed.ag .ag-n{font:500 clamp(40px,3.2vw,56px)/.9 var(--serif);color:var(--blue);min-width:.7em}
.ed.ag .ag-signin h3{font-size:clamp(22px,1.7vw,28px)}
.ed.ag .ag-signin .body{margin-top:6px}
.ed.ag .ag-side{display:grid;gap:18px;align-self:end;padding:clamp(22px,2.4vw,34px);border-radius:16px;background:var(--pale)}
.ed.ag .ag-side strong{color:var(--ink)}

.ed.ag .ag-lede{margin-top:20px}
.ed.ag .ag-tools{margin-top:clamp(24px,2.6vw,36px);display:grid;gap:18px}
.ed.ag .ag-tools li{display:grid;gap:3px}
.ed.ag .ag-tools code{font-size:14.5px;font-weight:650;color:var(--blue);overflow-wrap:anywhere}
.ed.ag .ag-tools span{color:var(--dim);line-height:1.5}
.ed.ag .ag-skill{align-self:center}
.ed.ag .ag-skill h3{font-size:clamp(28px,2.4vw,40px)}
.ed.ag .ag-skill .body{margin:12px 0 20px}
.ed.ag .ag-skill .tlink{display:inline-block;margin-top:16px}

.ed.ag .ag-keyrow{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5%;align-items:start}
.ed.ag .ag-key{padding:clamp(22px,2.6vw,38px);border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line)}
.ed.ag .ag-key h3{font-size:clamp(26px,2.2vw,36px)}
.ed.ag .ag-key .body{margin-top:10px}
.ed.ag .ag-key .btn{gap:8px}
.ed.ag .ag-key .btn[disabled]{opacity:.55;cursor:default}
.ed.ag .ag-key-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;align-items:start}
.ed.ag .ag-active{padding:5px 12px;border-radius:99px;background:#e2f6e7;color:#10601f;font-size:13px;font-weight:650}
.ed.ag .ag-secret{margin-top:24px;padding:16px;border-radius:12px;background:#fff8c7}
.ed.ag .ag-secret>p{font-size:14px}
.ed.ag .ag-secret-row{display:flex;gap:8px;align-items:center;margin-top:10px;padding:8px 8px 8px 14px;border-radius:10px;background:#141827;color:#eef1f8}
.ed.ag .ag-secret-row code{flex:1;min-width:0;font-size:13px;overflow-wrap:anywhere}
.ed.ag .ag-setup{margin-top:18px}
.ed.ag .ag-setup-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
.ed.ag .ag-setup-head p{font-size:14px;font-weight:650}
.ed.ag .ag-error{margin-top:16px;font-size:14px;color:#971111}
.ed.ag .ag-danger{background:#fff;color:#971111;box-shadow:inset 0 0 0 1.5px #f0c8c8}
.ed.ag .ag-danger:hover{background:#fff4f4}
.ed.ag .ag-spin{animation:ag-spin 1s linear infinite}
@keyframes ag-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.ed.ag .ag-spin{animation:none}}

.ed.ag .ag-configs{padding:0}
.ed.ag .ag-configs summary{font-size:clamp(22px,1.8vw,28px)}
.ed.ag .ag-configs-list{display:grid;gap:22px;margin-top:18px}
.ed.ag .ag-codecard-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}
.ed.ag .ag-codecard-head p{font-size:14px;font-weight:650}
.ed.ag .ag-configs-list .body{font-size:15.5px}
.ed.ag .ag-configs-list strong{color:var(--ink)}

.ed.ag .ag-access{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7%}
.ed.ag .ag-access h3{font-size:clamp(24px,2vw,32px)}
.ed.ag .ag-access ul{margin-top:16px;display:grid;gap:12px}
.ed.ag .ag-access li{display:flex;align-items:flex-start;gap:12px;font-size:16.5px;line-height:1.45}
.ed.ag .ag-access svg{flex-shrink:0;margin-top:2px}
.ed.ag .ag-yes{color:#10601f}
.ed.ag .ag-no{color:#971111}
.ed.ag .ag-text{margin-top:clamp(28px,3vw,44px);font-size:15px}

@media(max-width:990px){
.ed.ag .ag-hero,.ed.ag .ag-two,.ed.ag .ag-keyrow,.ed.ag .ag-prompt,.ed.ag .ag-tabpanel{grid-template-columns:minmax(0,1fr);gap:32px}
.ed.ag .ag-tabpanel{gap:20px}
.ed.ag .ag-chat{max-width:620px}
.ed.ag .ag-side{align-self:start}
}
@media(max-width:540px){
.ed.ag .ag-hero h1{font-size:clamp(40px,11.6vw,60px)}
.ed.ag .ag-urlbox{flex-wrap:wrap;padding:12px}
.ed.ag .ag-urlbox code{flex-basis:100%;font-size:13.5px}
.ed.ag .ag-urlbox .ag-copy{width:100%;justify-content:center}
.ed.ag .ag-access{grid-template-columns:minmax(0,1fr);gap:32px}
.ed.ag .ag-tabs [role=tab]{min-height:40px;padding:0 12px;font-size:14px}
.ed.ag .ag-guide{border-radius:16px}
.ed.ag .ag-secret-row{flex-wrap:wrap}
.ed.ag .ag-secret-row code{flex-basis:100%}
.ed.ag .ag-key .btns .btn{width:100%}
}
`;
