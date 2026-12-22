// Shared workspace design. Scoped to admin so the public portfolio keeps its layout.
export const WORKSPACE_DESIGN_CSS = `
#admin-workspace{--ws-accent:#66ead0;--ws-line:#324861;grid-template-columns:226px minmax(0,1fr)}
#admin-workspace .ws-content{padding:28px clamp(20px,3vw,48px) 40px}
#admin-workspace .ws-content>section{max-width:1440px}
body.admin-mode>nav.sticky{top:64px}
#admin-workspace .ws-content:has(#ws-cv-panel:not([hidden]) #am-cv-overlay){padding:0!important;overflow:hidden}
#admin-toolbar .ws-top{padding:0;gap:12px}
#admin-toolbar .ws-top>div:first-child{display:flex;align-items:center;gap:10px;min-width:0}
#admin-workspace .ws-sidebar{padding:24px 14px 18px}
#admin-workspace .ws-brand{margin-bottom:28px}
#admin-workspace .ws-sidebar nav button{min-height:46px;border-radius:12px}
#admin-workspace .ws-sidebar nav button[aria-current]{box-shadow:inset 3px 0 0 var(--ws-accent)}
#admin-workspace .ws-heading{margin-bottom:24px}
#admin-workspace .ws-card{border-radius:16px}
#admin-workspace .studio-tabs{gap:4px;padding:5px;border:1px solid var(--ws-line);border-radius:12px;background:#101e30;width:fit-content;max-width:100%}
#admin-workspace .studio-tabs button{border:0;min-height:40px;background:transparent}
#admin-workspace .studio-tabs button[aria-selected=true]{background:#2e4b6c!important}
#admin-workspace .studio-form input,#admin-workspace .studio-form select,#admin-workspace .studio-form textarea{min-height:44px;border-radius:10px;min-width:0}
#admin-workspace .studio-form label{line-height:1.6}
#admin-workspace .studio-list{max-height:60dvh;overflow:auto;padding:3px}
#admin-workspace .studio-list button{min-height:48px;overflow-wrap:anywhere}
#admin-workspace .studio-status{padding:10px 0;line-height:1.7}
#admin-workspace .aip-step:has(>.aip-num[hidden]){grid-template-columns:minmax(0,1fr)}
#admin-workspace button:disabled{opacity:.5;cursor:not-allowed}
#admin-workspace .ws-search{max-width:none;min-height:48px}
#admin-workspace .ws-section-row{padding:20px;gap:16px}
#admin-workspace .ws-section-copy p{font-size:12px!important}
#ws-content-results{font-size:12px;color:#b0c5df;margin:-10px 0 14px}
#admin-workspace .ws-health-row{gap:10px}.ws-health-row>div{flex:1;min-width:0}.ws-health-row small{overflow-wrap:anywhere}
#admin-workspace .ws-health-row button{font-size:11px;padding:7px 10px;flex-shrink:0}
#ws-sidebar-toggle{font-size:18px!important;padding:6px 10px!important}
#admin-workspace.ws-sidebar-collapsed{grid-template-columns:76px minmax(0,1fr)}
.ws-sidebar-collapsed .ws-brand>div,.ws-sidebar-collapsed .ws-nav-label,.ws-sidebar-collapsed .ws-sidebar-bottom,.ws-sidebar-collapsed .ws-nav-text,.ws-sidebar-collapsed .ws-new{display:none}
#admin-workspace.ws-sidebar-collapsed .ws-sidebar nav button{justify-content:center;padding:12px}
.ws-sidebar-collapsed .ws-brand{justify-content:center}
.ws-live #ws-status-dot.disconnected{background:#f28c9b}.ws-live #ws-status-dot.syncing{background:#f4cd82}
@media(max-width:700px){
 #admin-workspace,#admin-workspace.ws-sidebar-collapsed{grid-template-columns:minmax(0,1fr)}
 #admin-workspace .ws-content{padding:20px 14px 32px}#admin-workspace .ws-sidebar{padding:8px}
 #ws-sidebar-toggle{display:none}#admin-toolbar .ws-top{padding:0 12px}
 #admin-workspace .ws-sidebar nav button{min-height:44px;font-size:12px}
 .ws-sidebar-collapsed .ws-nav-text{display:inline}#admin-workspace .ws-breadcrumb{display:none}
 #admin-workspace .ws-section-row{padding:16px 12px}.ws-health-row{flex-wrap:wrap}
 #admin-workspace .ws-section-copy p{display:block!important}.ws-section-copy{min-width:150px}
 #ws-fullscreen{display:none}.ws-live{min-width:0}.ws-live #ws-status{max-width:110px}
}
#admin-pw-box{position:relative}
#admin-pw-box [data-admin-language]{position:absolute;top:12px;right:12px}
#admin-toolbar [data-admin-language],#admin-pw-box [data-admin-language]{background:#183e48;color:#91f7df;border:1px solid #39736e;border-radius:8px;min-width:44px;min-height:44px;font:700 13px system-ui;cursor:pointer}
#admin-toolbar [data-admin-language]:hover,#admin-pw-box [data-admin-language]:hover{background:#255661}
#admin-workspace:lang(vi) .ws-primary{white-space:normal}
@media(max-width:960px){#admin-toolbar:lang(vi) #ws-location{display:none}}
@media(max-width:600px){
 .admin-workspace-open #admin-toolbar #admin-export-cv-btn{display:none}
 #admin-toolbar:lang(vi) .ws-live #ws-status{display:none}
}
@media(max-width:420px){#admin-toolbar:lang(vi) .am-toolbar-badge{display:none}}
.import-file-picker{display:flex;position:relative;align-items:center;gap:12px;margin:10px 0;overflow-wrap:anywhere}
.import-file-picker>span:first-of-type{padding:12px;background:#284566;border-radius:8px;flex-shrink:0}
#import-file{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
.import-file-picker:focus-within{outline:2px solid var(--ws-accent)}
/* Session toolbar, shared by the workspace and site preview */
.am-pw-icon{margin-inline:auto}
#admin-toolbar .am-toolbar-badge{display:flex;align-items:center;gap:10px}
#admin-toolbar .ws-top{display:none;flex:1;min-width:0;border:0;background:transparent;color:#dbeafe}
.admin-workspace-open #admin-firebase-dot,.admin-workspace-open #admin-toolbar .am-toolbar-badge{display:none}
.admin-workspace-open #admin-toolbar .ws-top{display:flex}
#admin-toolbar .ws-top button{border-radius:8px;min-width:40px;height:40px;background:#1c2a41;color:#def0ff;border:1px solid #33465f;cursor:pointer}
#admin-toolbar .ws-top button:hover{background:#2c4360}
#admin-toolbar #ws-refresh{font-size:18px}
#admin-toolbar #ws-fullscreen{padding-inline:12px}
#admin-toolbar :focus-visible{outline:2px solid #66ead0;outline-offset:2px}
#admin-toolbar .am-btn{min-height:40px;font-size:12px}
#admin-toolbar .ws-live{font-size:12px}
#admin-toolbar .ws-breadcrumb{font-size:11px}
#admin-toolbar #ws-location{font-size:14px}
#admin-toolbar #admin-workspace-toggle{background:#243750;border:1px solid #415675}

/* Navigation and common page hierarchy */
#admin-workspace{--panel:#152238;--muted:#b5c5dc;background:#0c1525}
#admin-workspace .ws-sidebar{background:#101b2e}
#admin-workspace .ws-brand{padding-inline:6px;font-size:17px}
.ws-brand img{flex:none}
#admin-workspace .ws-brand small{font-size:12px;font-weight:500;letter-spacing:0;color:var(--muted);margin:0}
#admin-workspace .ws-sidebar nav button{border-radius:9px;font-weight:500}
#admin-workspace .ws-sidebar nav button[aria-current]{color:var(--ws-accent);background:#17373f;border-color:#275258}
#admin-workspace .ws-sidebar nav button:hover{background:#263a54}
#admin-workspace .ws-heading .ws-eyebrow,.cv-studio-header .cv-eyebrow{display:none}
#admin-workspace .ws-heading h1{margin:0;letter-spacing:-.8px}
#admin-workspace .ws-heading p{margin:5px 0 0;color:var(--muted);font-size:14px}
#admin-workspace .ws-card{background:var(--panel);border-radius:14px;padding:22px}
#admin-workspace .ws-primary{color:#092f30;background:var(--ws-accent);border-color:transparent;font-size:13px;min-height:44px}
#admin-workspace .ws-primary:hover{background:#99f4e2}
#admin-workspace :is(.studio-actions,.ws-row-actions,.studio-tabs,.ws-heading,.ws-health-row) button{min-height:44px;font-size:13px}
#admin-workspace .studio-tabs button[aria-selected=true]{background:#204648!important;color:#a5ffed}
#admin-workspace .ws-row-actions button{min-width:44px}
#admin-workspace .ws-section-row{padding:14px 18px}
#admin-workspace .ws-section-row:hover{background:#1b2d46}
#admin-workspace .ws-count{font-size:12px}
#admin-workspace .ws-search input{font-size:14px;min-width:0}
#admin-workspace .ws-search:focus-within{border-color:var(--ws-accent)}
#admin-workspace .ws-search input:focus-visible{outline:0}
#admin-workspace .ws-card :is(input:not([type=checkbox],[type=radio],[type=color],[type=range]),textarea,select){max-width:100%;background:#0d192c;color:#eff6ff;border:1px solid #536986;border-radius:8px;padding:10px 12px;min-height:44px;font-size:14px}
#admin-workspace .ws-card ::placeholder{color:#99adc7}
#admin-workspace input[type=file]::file-selector-button{background:#284566;border:none;color:white;border-radius:6px;padding:7px 10px;cursor:pointer}
#admin-workspace .profile-action-bar{bottom:0}
#admin-workspace .import-steps li[aria-current]{background:#193f43;color:#93f5df;border-color:#428c84}
#admin-workspace #ws-ai-empty{text-align:center;padding:clamp(30px,6vw,86px) 18px}
#ws-ai-empty>i{display:inline-block;font-size:32px;color:var(--ws-accent);margin-bottom:16px}
#ws-ai-panel:has(#ws-ai-empty:not([hidden])) .ws-heading button{display:none}
#admin-workspace #am-cv-overlay .cv-studio-header{align-items:center;padding:10px 18px}
#admin-workspace #am-cv-overlay .cv-studio-header p{margin:0}
#admin-workspace #am-cv-overlay #am-cv-editor-tools,
#admin-workspace #am-cv-overlay[data-step=content] #am-cv-preview-message{color:#233b56}
#admin-workspace #am-cv-overlay[data-step=content] #am-cv-preview-message{padding:10px 18px;font-size:13px}
#admin-workspace #am-cv-overlay .am-cv-field [contenteditable]:focus-visible{outline:3px solid #2252a1}

/* Overview */
#admin-workspace .ws-metrics article{background:var(--panel);padding:16px 18px;border-radius:12px}
#admin-workspace .ws-metrics article>div{font-size:13px;color:var(--muted)}
#admin-workspace .ws-metrics i{color:var(--ws-accent);font-size:20px}
#admin-workspace .ws-metrics strong{margin-top:4px;font-weight:650;font-variant-numeric:tabular-nums}
#admin-workspace .ws-grid{grid-template-columns:1.15fr 1fr;gap:18px}
#admin-workspace .ws-card-heading h2{margin:0}
.ws-task-list{display:grid;gap:10px}
#admin-workspace .ws-task{display:flex;align-items:center;text-align:left;gap:14px;background:#192b44;padding:15px;border-radius:10px}
#admin-workspace .ws-task:hover,#admin-workspace .ws-shortcuts button:hover{background:#233957;border-color:#638693}
.ws-task i:first-child{font-size:20px;color:var(--ws-accent);background:#1e424c;padding:6px 10px;border-radius:9px}
.ws-task i:last-child{margin-left:auto;color:var(--muted)}
.ws-task strong,.ws-health-row strong{display:block;font-size:14px}
.ws-task small,.ws-health-row small{display:block;color:var(--muted);font-size:12px;margin-top:3px;line-height:1.5}
#admin-workspace .ws-shortcuts button,#admin-workspace .ws-section-heading button{font-size:13px;min-height:44px}
#admin-workspace .ws-section-heading{margin:18px 0 8px}
#admin-workspace .ws-section-heading h2{margin:0}
@media(max-width:1050px){
 #admin-workspace .ws-grid{grid-template-columns:1fr}
 #admin-toolbar .ws-breadcrumb,#admin-toolbar #ws-fullscreen{display:none}
 #admin-workspace .ws-metrics{grid-template-columns:1fr 1fr}
}
@media(max-width:800px){
 #admin-toolbar #ws-location,#admin-toolbar .am-toolbar-badge img{display:none}
 #admin-toolbar .ws-top{padding:0!important}
 #admin-workspace .ws-card{padding:16px}
 #admin-workspace .ws-section-row{flex-wrap:wrap}
 #admin-workspace .ws-row-actions{margin-left:auto}
}
@media(max-width:700px){
 #admin-toolbar .am-toolbar-inner,#admin-toolbar .am-toolbar-actions{gap:6px}
 #admin-toolbar .am-btn,#admin-toolbar .ws-top button{min-height:44px;font-size:11px}
 #admin-toolbar .ws-top>div:first-child{display:none}
 #admin-toolbar .ws-live{gap:5px;font-size:11px}
 #admin-workspace .ws-sidebar nav{scrollbar-width:thin}
 #admin-workspace .ws-sidebar nav button{flex-shrink:0}
 #admin-workspace .ws-heading{gap:12px;margin-bottom:18px}
 #admin-workspace .ws-heading p{font-size:13px}
 #admin-workspace .ws-metrics article{padding:12px}
 #admin-workspace .ws-metrics article>div{font-size:12px;gap:6px}
 #admin-workspace .ws-metrics strong{font-size:24px}
 #admin-workspace .ws-task{padding:12px;gap:10px}
 #admin-workspace .studio-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%}
 #admin-workspace .studio-tabs button{font-size:12px;padding:7px}
 #admin-workspace [aria-label="Content pages"]{grid-template-columns:repeat(3,minmax(0,1fr))}
 #admin-workspace .ws-section-row{padding:14px;gap:8px}
 #admin-workspace .ws-shortcuts button{font-size:12px;padding:12px;gap:6px}
 #admin-workspace .ws-shortcuts button i:last-child{display:none}
}
@media(max-width:480px){
 #admin-toolbar .am-toolbar-badge{font-size:0!important}
 #admin-toolbar .am-toolbar-badge img{display:block}
 #admin-toolbar .ws-live #ws-status{max-width:68px;overflow-wrap:anywhere}
 #admin-toolbar #admin-logout{padding-inline:8px}
}
@media(max-width:365px){
 #admin-toolbar .ws-live #ws-status{display:none}
 #admin-workspace .ws-section-icon{display:none}
}
`;
