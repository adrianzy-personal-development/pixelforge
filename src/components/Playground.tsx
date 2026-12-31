"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import JSZip from "jszip";
import {
  Code2, Eye, FileCode2, FolderOpen, LayoutTemplate, Download, Save,
  RotateCcw, Play, Smartphone, Tablet, Monitor, Maximize2, Terminal,
  ChevronDown, Plus, Search, X, Check, CircleHelp, PanelLeftClose,
  PanelLeftOpen, Copy, Sparkles, Braces, Palette, Command, Menu
} from "lucide-react";

type Tab = "html" | "css" | "js";
type Template = { id: string; name: string; category: string; description: string; html: string; css: string; js: string };

const starter = {
  html: `<main class="page">
  <nav class="nav">
    <a class="brand" href="#">forma<span>.</span></a>
    <div class="nav-links"><a href="#work">Work</a><a href="#about">About</a></div>
    <button class="nav-cta" id="hello">Let's talk ↗</button>
  </nav>

  <section class="hero">
    <p class="eyebrow"><span class="dot"></span> INDEPENDENT DIGITAL STUDIO</p>
    <h1>Ideas into<br><em>something</em> real.</h1>
    <p class="sub">We build thoughtful digital experiences for people moving the world forward.</p>
    <a class="hero-link" href="#work">Explore our work <span>↗</span></a>
    <div class="orb-wrap" aria-hidden="true"><div class="orb"></div><div class="orb-ring"></div></div>
  </section>

  <section class="work" id="work">
    <div><span class="eyebrow">SELECTED WORK / 2025—26</span><h2>Made with intent.</h2></div>
    <div class="work-grid">
      <article class="work-card card-one"><span>01 / DIGITAL</span><b>Objects of<br>tomorrow</b><i>↗</i></article>
      <article class="work-card card-two"><span>02 / IDENTITY</span><b>Less, but<br>better.</b><i>↗</i></article>
    </div>
  </section>
  <footer id="about">© forma studio — Made for the curious.</footer>
</main>`,
  css: `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap');

:root { color-scheme: light; --ink:#20211e; --paper:#f4f2ec; --accent:#a9c6a0; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin:0; background:var(--paper); color:var(--ink); font:14px/1.6 'DM Sans',sans-serif; }
a { color:inherit; text-decoration:none; }
button { font:inherit; cursor:pointer; }
.page { max-width:1100px; margin:auto; padding:0 6%; overflow:hidden; }
.nav { height:76px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #20211e20; }
.brand { font-size:23px; font-weight:700; letter-spacing:-1.5px; }
.brand span { color:#6f9366; }
.nav-links { display:flex; gap:28px; color:#777970; }
.nav-cta { border:1px solid #20211e40; border-radius:99px; padding:9px 16px; background:transparent; }
.hero { min-height:540px; position:relative; padding:92px 0 84px; }
.eyebrow { font-size:10px; letter-spacing:1.8px; font-weight:700; color:#797b72; }
.dot { display:inline-block; width:6px; height:6px; background:#72956a; border-radius:50%; margin:0 8px 1px 0; }
h1 { font-size:clamp(56px,9vw,108px); line-height:.98; letter-spacing:-6px; margin:24px 0; font-weight:500; position:relative; z-index:2; }
h1 em { font-family:'Playfair Display',serif; font-weight:500; color:#77936f; }
.sub { max-width:350px; color:#73756c; font-size:15px; }
.hero-link { display:inline-flex; gap:28px; align-items:center; margin-top:20px; padding-bottom:6px; border-bottom:1px solid #20211e70; font-weight:600; }
.hero-link span { font-size:19px; }
.orb-wrap { position:absolute; right:5%; top:100px; width:260px; height:260px; display:grid; place-items:center; }
.orb { width:190px; height:190px; border-radius:50%; background:radial-gradient(circle at 30% 24%,#f8f7ee 0,#c5d5bc 15%,#87a57d 45%,#526a4d 75%,#263b2a 100%); box-shadow:inset -24px -25px 45px #15231870,0 28px 60px #6c846333; animation:float 7s ease-in-out infinite; }
.orb-ring { position:absolute; width:260px; height:90px; border:1px solid #77936f90; border-radius:50%; transform:rotate(-28deg); }
.work { padding:52px 0 80px; border-top:1px solid #20211e20; }
.work h2 { font-size:36px; letter-spacing:-1.5px; margin:8px 0 28px; font-weight:500; }
.work-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.work-card { min-height:220px; border-radius:5px; padding:22px; display:flex; flex-direction:column; align-items:flex-start; position:relative; overflow:hidden; }
.work-card span { font-size:10px; letter-spacing:1px; opacity:.65; }
.work-card b { font-size:32px; line-height:1.08; letter-spacing:-1px; margin:auto 0; font-weight:500; }
.work-card i { position:absolute; right:22px; bottom:18px; font-size:22px; font-style:normal; }
.card-one { background:#d9e1d1; }
.card-two { background:#d8d4c8; }
footer { padding:22px 0 32px; color:#8a8b83; font-size:11px; border-top:1px solid #20211e20; }
@keyframes float { 0%,100%{transform:translateY(0) rotate(-5deg)} 50%{transform:translateY(-13px) rotate(3deg)} }
@media(max-width:620px) { .page{padding:0 22px}.nav{height:64px}.nav-links{display:none}.hero{padding:72px 0 70px;min-height:610px}h1{font-size:clamp(54px,15vw,82px);letter-spacing:-3.5px}.orb-wrap{top:auto;bottom:20px;right:4%;transform:scale(.72);transform-origin:bottom right}.sub{max-width:290px}.work{padding-top:36px}.work-grid{grid-template-columns:1fr}.work-card{min-height:190px}.work h2{font-size:30px} }
`,
  js: `document.querySelector('#hello')?.addEventListener('click', () => {
  alert('Thanks for stopping by! ✦');
});

document.querySelectorAll('.work-card').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.transform = \`perspective(700px) rotateX(\${(0.5-y)*3}deg) rotateY(\${(x-0.5)*3}deg)\`;
  });
  card.addEventListener('pointerleave', () => card.style.transform = '');
});
`
};

const templates: Template[] = [
  { id:"studio", name:"Forma Studio", category:"Landing page", description:"Editorial studio landing page", ...starter },
  { id:"saas", name:"SaaS Launch", category:"Landing page", description:"Minimal product landing page", html:`<main class="saas"><nav><b>northstar<span>•</span></b><a href="#features">Features</a><a href="#pricing">Pricing</a><button id="start">Get started ↗</button></nav><section class="saas-hero"><span class="tag">✦ INTRODUCING NORTHSTAR 2.0</span><h1>Make room for<br><em>better work.</em></h1><p>The calm, clear workspace that helps ambitious teams do their best work.</p><button id="start2">Start for free <span>→</span></button><div class="dashboard"><div class="dash-top"><b>Good morning, Alex</b><span>Today, Tuesday 14</span></div><div class="dash-stats"><div><small>Tasks completed</small><strong>24 <i>+12%</i></strong></div><div><small>Focus time</small><strong>6.4h</strong></div><div><small>Team progress</small><strong>82%</strong></div></div><div class="dash-line"></div><div class="dash-line short"></div></div></section><section id="features" class="features"><small>BUILT FOR FOCUS</small><h2>Less noise.<br>More momentum.</h2></section><footer id="pricing">northstar © 2026</footer></main>`, css:`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');*{box-sizing:border-box}body{margin:0;background:#f5f6f2;color:#22251f;font:14px 'DM Sans',sans-serif}.saas{max-width:1000px;margin:auto;padding:0 5%}.saas nav{height:76px;display:flex;align-items:center;gap:26px;border-bottom:1px solid #22251f17}.saas nav b{font-size:21px;margin-right:auto;letter-spacing:-1px}.saas nav b span{color:#7e9d71}.saas nav a{color:#73786e}.saas button{border:0;border-radius:9px;padding:11px 16px;background:#242820;color:#fff}.saas-hero{text-align:center;padding:72px 0 0}.tag{font-size:10px;letter-spacing:1px;border:1px solid #dce0d6;padding:8px 12px;border-radius:99px;color:#64745e}.saas h1{font:700 clamp(45px,7vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-4px;margin:25px 0 14px}.saas h1 em{font-style:normal;color:#7c966f}.saas-hero p{max-width:420px;margin:0 auto 24px;color:#74796e;line-height:1.7}.saas-hero>button{padding:13px 20px}.saas-hero>button span{margin-left:18px}.dashboard{max-width:680px;margin:55px auto 0;text-align:left;background:#fff;border:1px solid #e5e8e0;border-radius:14px;padding:24px;box-shadow:0 25px 70px #20251a12}.dash-top{display:flex;justify-content:space-between;font-size:12px}.dash-top span,small{color:#8b9086}.dash-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:24px 0}.dash-stats div{background:#f6f7f3;padding:15px;border-radius:9px}.dash-stats small{display:block;font-size:10px}.dash-stats strong{display:block;font-size:24px;margin-top:8px}.dash-stats i{font-size:10px;color:#72956a;font-style:normal}.dash-line{height:8px;background:#e9ede5;border-radius:8px;margin:12px 0}.dash-line:after{content:'';display:block;width:72%;height:100%;border-radius:8px;background:#a9c6a0}.dash-line.short:after{width:43%}.features{padding:75px 0}.features small{letter-spacing:2px}.features h2{font:600 40px/1.1 Manrope;letter-spacing:-2px}footer{padding:20px 0;border-top:1px solid #22251f17;color:#858a80}@media(max-width:600px){.saas{padding:0 20px}.saas nav{gap:14px}.saas nav a{display:none}.saas h1{letter-spacing:-2px}.saas-hero{padding-top:55px}.dashboard{padding:15px;margin-top:40px}.dash-stats{gap:6px}.dash-stats div{padding:9px}.dash-stats strong{font-size:18px}.dash-top span{font-size:10px}}`, js:`document.querySelectorAll('#start,#start2').forEach(b=>b.addEventListener('click',()=>alert('Welcome to Northstar — your free workspace is ready to explore.')));` },
  { id:"login", name:"Mono Login", category:"UI component", description:"Clean login screen", html:`<main class="login-wrap"><section class="login"><div class="mark">✳</div><p class="eyebrow">WELCOME BACK</p><h1>Good to see<br>you again.</h1><p class="muted">Enter your details to access your workspace.</p><form id="login-form"><label>Email address</label><input type="email" placeholder="you@example.com" required><label>Password</label><input type="password" placeholder="••••••••" required><div class="options"><label class="check"><input type="checkbox"> Remember me</label><a href="#">Forgot password?</a></div><button>Sign in <span>↗</span></button></form><p class="foot">New around here? <a href="#">Create an account</a></p></section></main>`, css:`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');*{box-sizing:border-box}body{margin:0;background:#f2f2ee;color:#24251f;font:14px 'DM Sans',sans-serif}.login-wrap{min-height:100vh;display:grid;place-items:center;padding:24px}.login{width:100%;max-width:380px;background:#fff;padding:36px;border:1px solid #e8e8e2;border-radius:16px;box-shadow:0 20px 60px #20251a0b}.mark{width:42px;height:42px;display:grid;place-items:center;border-radius:12px;background:#24251f;color:#fff;font-size:23px}.eyebrow{font-size:10px;letter-spacing:1.8px;color:#777c71;font-weight:700;margin-top:30px}.login h1{font-size:38px;line-height:1.05;letter-spacing:-2px;margin:10px 0}.muted{color:#85887f;line-height:1.6}.login form{margin-top:28px}.login form>label{display:block;font-size:12px;font-weight:600;margin:17px 0 7px}.login input:not([type=checkbox]){width:100%;padding:13px;border:1px solid #e0e2da;border-radius:8px;font:inherit;outline:none}.login input:focus{border-color:#8ca681;box-shadow:0 0 0 3px #a9c6a022}.options{display:flex;justify-content:space-between;align-items:center;margin:15px 0 22px;font-size:11px}.options a,.foot a{color:#617c58}.check{display:flex;align-items:center;gap:5px}.login button{width:100%;border:0;border-radius:8px;background:#24251f;color:#fff;padding:13px;font-weight:600}.login button span{float:right}.foot{text-align:center;font-size:11px;color:#898c83;margin-top:23px}@media(max-width:420px){.login{padding:26px}.login h1{font-size:34px}}`, js:`document.querySelector('#login-form')?.addEventListener('submit',e=>{e.preventDefault();alert('Demo only: form validated successfully. No account data was sent.');});` },
  { id:"cards", name:"Motion Cards", category:"Animation", description:"Interactive tilt cards", html:`<main class="gallery"><header><span class="label">INTERACTION STUDY / 001</span><h1>Small details.<br><em>Big feelings.</em></h1><p>A little motion can make a digital space feel alive.</p></header><section class="cards"><article class="card c1"><span>01 — FORM</span><div class="shape shape1"></div><h2>Find your<br>own rhythm.</h2><a href="#">Explore study ↗</a></article><article class="card c2"><span>02 — SPACE</span><div class="shape shape2"></div><h2>Room to<br>think clearly.</h2><a href="#">Explore study ↗</a></article><article class="card c3"><span>03 — LIGHT</span><div class="shape shape3"></div><h2>Follow the<br>feeling.</h2><a href="#">Explore study ↗</a></article></section></main>`, css:`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;1,500&display=swap');*{box-sizing:border-box}body{margin:0;background:#f3f1eb;color:#272820;font:14px 'DM Sans',sans-serif}.gallery{max-width:1000px;margin:auto;padding:60px 5%}.label{font-size:10px;letter-spacing:2px;color:#777b70}header h1{font-size:clamp(45px,7vw,72px);line-height:1;letter-spacing:-3px;margin:22px 0 14px}header h1 em{font-family:'Playfair Display',serif;font-weight:500;color:#7e9774}header p{color:#7c8076}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-top:48px}.card{position:relative;min-height:320px;padding:20px;border-radius:12px;overflow:hidden;transition:transform .2s ease;transform-style:preserve-3d;box-shadow:0 20px 40px #24251a10}.card>span{font-size:10px;letter-spacing:1px;opacity:.65}.card h2{position:absolute;bottom:54px;left:20px;font-size:27px;line-height:1.05;letter-spacing:-1px}.card>a{position:absolute;bottom:20px;left:20px;font-size:11px}.c1{background:#dce4d5}.c2{background:#e3d9ca}.c3{background:#d4dfe0}.shape{position:absolute;width:130px;height:130px;top:70px;right:-15px;border-radius:50%;filter:blur(.2px)}.shape1{background:radial-gradient(circle at 28% 25%,#e8f1de,#88a27c 48%,#3e5d43);box-shadow:inset -14px -17px 25px #1f382c55}.shape2{border-radius:36% 64% 65% 35%;background:linear-gradient(135deg,#f4e7d2,#b9a084 60%,#756b5b);transform:rotate(30deg)}.shape3{background:radial-gradient(circle at 30% 30%,#fff,#91b5b8 35%,#476e75 70%);box-shadow:0 0 35px #729ca655}@media(max-width:700px){.gallery{padding:38px 20px}.cards{grid-template-columns:1fr 1fr}.card{min-height:270px}.card h2{font-size:23px}}@media(max-width:470px){.cards{grid-template-columns:1fr}.card{min-height:245px}.shape{right:8px}}`, js:`document.querySelectorAll('.card').forEach(card=>{card.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width;const y=(e.clientY-r.top)/r.height;card.style.transform=\`perspective(700px) rotateX(\${(0.5-y)*7}deg) rotateY(\${(x-0.5)*7}deg) translateY(-3px)\`;});card.addEventListener('pointerleave',()=>card.style.transform='');});` }
];

const iconFor: Record<Tab, typeof Code2> = { html: FileCode2, css: Palette, js: Braces };

function makeDocument(html: string, css: string, js: string) {
  const safeJs = js.replace(/<\/script/gi, "<\\/script");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><style>${css.replace(/<\/style/gi, "<\\/style")}</style></head>
<body>${html}
<script>
(function(){
  const send = (type, args) => parent.postMessage({ __pixelforge: true, type, args }, '*');
  const oldLog = console.log.bind(console), oldWarn = console.warn.bind(console), oldError = console.error.bind(console);
  console.log = (...args) => { send('console', {level:'log', values:args.map(safe)}); oldLog(...args); };
  console.warn = (...args) => { send('console', {level:'warn', values:args.map(safe)}); oldWarn(...args); };
  console.error = (...args) => { send('console', {level:'error', values:args.map(safe)}); oldError(...args); };
  function safe(v){ try { return typeof v === 'string' ? v : JSON.stringify(v) ?? String(v); } catch { return String(v); } }
  window.addEventListener('error', e => send('console', {level:'error', values:[e.message + (e.lineno ? ' (line '+e.lineno+')' : '')]}));
  window.addEventListener('unhandledrejection', e => send('console', {level:'error', values:['Unhandled promise rejection: '+safe(e.reason)]}));
  window.addEventListener('click', e => { const a=e.target.closest('a[href="#"]'); if(a)e.preventDefault(); });
  try {
    const fn = new Function('window','document','parent','console', ${JSON.stringify(safeJs)});
    fn(window,document,undefined,console);
  } catch(e) { send('console',{level:'error',values:[e.message]}); }
})();
<\/script>
</body></html>`;
}

function downloadText(filename: string, content: string, type = "text/plain") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export default function Playground() {
  const [code, setCode] = useState(starter);
  const [activeTab, setActiveTab] = useState<Tab>("html");
  const [activeTemplate, setActiveTemplate] = useState("studio");
  const [templateOpen, setTemplateOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [consoleLines, setConsoleLines] = useState<{level:string; values:string[]; time:string}[]>([]);
  const [toast, setToast] = useState("");
  const [savedAt, setSavedAt] = useState("");
  const [previewKey, setPreviewKey] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [projectName, setProjectName] = useState("Untitled Project");
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [effectOpen, setEffectOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<"editor" | "preview">("editor");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const documentHtml = useMemo(() => makeDocument(code.html, code.css, code.js), [code]);
  const filteredTemplates = templates.filter(t => (t.name + " " + t.category + " " + t.description).toLowerCase().includes(search.toLowerCase()));

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(""), 2600);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("pixelforge-project-v1");
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.code && typeof saved.code.html === "string" && typeof saved.code.css === "string" && typeof saved.code.js === "string") {
          setCode(saved.code);
          setProjectName(saved.projectName || "Untitled Project");
          setActiveTemplate(saved.activeTemplate || "custom");
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem("pixelforge-project-v1", JSON.stringify({ code, projectName, activeTemplate }));
        setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      } catch { setSavedAt("Local storage full"); }
    }, 700);
    return () => clearTimeout(t);
  }, [code, projectName, activeTemplate]);

  useEffect(() => {
    const listener = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.__pixelforge !== true) return;
      if (data.type === "console") {
        const values = Array.isArray(data.args?.values) ? data.args.values.map(String) : [];
        setConsoleLines(prev => [...prev.slice(-99), { level: data.args.level || "log", values, time: new Date().toLocaleTimeString([], { hour:"2-digit", minute:"2-digit", second:"2-digit" }) }]);
      }
    };
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, []);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const updateCode = (tab: Tab, value: string) => {
    setCode(prev => ({ ...prev, [tab]: value }));
    setActiveTemplate("custom");
  };

  const loadTemplate = (template: Template) => {
    setCode({ html: template.html, css: template.css, js: template.js });
    setActiveTemplate(template.id);
    setTemplateOpen(false);
    setSearch("");
    setConsoleLines([]);
    setPreviewKey(k => k + 1);
    notify(`${template.name} loaded`);
  };

  const runPreview = () => {
    setConsoleLines([]);
    setPreviewKey(k => k + 1);
    setMobilePane("preview");
    notify("Preview refreshed");
  };

  const resetCode = () => {
    if (!window.confirm("Reset the editor to the starter template? Your current edits will be replaced.")) return;
    setCode(starter); setActiveTemplate("studio"); setConsoleLines([]); setPreviewKey(k => k + 1); notify("Starter restored");
  };

  const exportZip = async () => {
    const zip = new JSZip();
    zip.file("index.html", `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${projectName.replace(/[<>]/g,"")}</title><link rel="stylesheet" href="style.css"></head><body>\n${code.html}\n<script src="script.js"><\/script></body></html>`);
    zip.file("style.css", code.css);
    zip.file("script.js", code.js);
    zip.file("README.md", `# ${projectName}\n\nCreated with PIXELFORGE.\n\nOpen index.html in a browser. For browser restrictions around local files, use a local static server.\n`);
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${projectName.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "pixelforge-project"}.zip`; a.click();
    URL.revokeObjectURL(url); notify("Project ZIP exported");
  };

  const importFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    const picked = Array.from(files);
    const read = async (file: File) => ({ name:file.name.toLowerCase(), text: await file.text() });
    try {
      const data = await Promise.all(picked.map(read));
      const html = data.find(f => f.name.endsWith(".html"));
      const css = data.find(f => f.name.endsWith(".css"));
      const js = data.find(f => f.name.endsWith(".js"));
      if (!html && !css && !js) { notify("Choose HTML, CSS, or JS files"); return; }
      setCode(prev => ({ html: html?.text ?? prev.html, css: css?.text ?? prev.css, js: js?.text ?? prev.js }));
      setActiveTemplate("custom");
      notify("Code imported");
    } catch { notify("Could not read selected files"); }
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const applyEffect = (name: string) => {
    const effects: Record<string, string> = {
      "Glass card": `.glass-card{background:rgba(255,255,255,.12);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.22);border-radius:20px;box-shadow:0 20px 50px rgba(0,0,0,.15);padding:24px;color:inherit;}`,
      "Soft glow": `.soft-glow{box-shadow:0 0 0 1px rgba(126,160,116,.3),0 10px 35px rgba(126,160,116,.22);}`,
      "Gradient text": `.gradient-text{background:linear-gradient(100deg,#8ba97d,#c8d6b7);-webkit-background-clip:text;background-clip:text;color:transparent;}`,
      "3D hover": `.tilt-card{transition:transform .25s cubic-bezier(.16,1,.3,1);transform-style:preserve-3d;}.tilt-card:hover{transform:perspective(800px) rotateX(3deg) rotateY(-4deg) translateY(-4px);}`,
      "Shimmer": `@keyframes pf-shimmer{to{background-position:200% center}}.shimmer{background:linear-gradient(100deg,#ddd 25%,#fff 50%,#ddd 75%);background-size:200% auto;animation:pf-shimmer 2s linear infinite;}`,
      "Floating": `@keyframes pf-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}.floating{animation:pf-float 4s ease-in-out infinite;}`
    };
    updateCode("css", code.css + `\n\n/* PIXELFORGE effect: ${name} */\n` + effects[name]);
    setEffectOpen(false);
    notify(`${name} CSS added — apply its class in HTML`);
    setActiveTab("css");
  };

  const currentIcon = iconFor[activeTab];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark"><Code2 size={19} strokeWidth={2.2}/></div>
          <div className="brand-copy"><span className="brand-name">PIXELFORGE</span><span className="brand-sub">CREATIVE STUDIO</span></div>
        </div>
        <div className="topbar-center"><span className="status-dot"/><span>All changes saved</span><span className="save-time">{savedAt ? `· ${savedAt}` : ""}</span></div>
        <div className="topbar-actions">
          <button className="icon-button mobile-only" onClick={() => setSidebarOpen(v=>!v)} aria-label="Toggle project panel"><Menu size={17}/></button>
          <button className="quiet-button" onClick={() => setImportOpen(true)}><FolderOpen size={15}/> <span>Import</span></button>
          <button className="primary-button" onClick={exportZip}><Download size={15}/> <span>Export ZIP</span></button>
        </div>
      </header>

      <div className="workspace">
        <aside className={`project-rail ${sidebarOpen ? "" : "rail-closed"}`}>
          <div className="rail-heading"><span>WORKSPACE</span><button className="tiny-icon" onClick={() => setSidebarOpen(false)} aria-label="Collapse workspace"><PanelLeftClose size={15}/></button></div>
          <button className={`rail-item ${!templateOpen ? "selected" : ""}`} onClick={() => setTemplateOpen(false)}><Code2 size={16}/><span>Playground</span><kbd>⌘ 1</kbd></button>
          <button className={`rail-item ${templateOpen ? "selected" : ""}`} onClick={() => setTemplateOpen(true)}><LayoutTemplate size={16}/><span>Templates</span><span className="rail-count">{templates.length}</span></button>
          <button className={`rail-item ${effectOpen ? "selected" : ""}`} onClick={() => setEffectOpen(v=>!v)}><Sparkles size={16}/><span>Effect Lab</span></button>
          <div className="rail-divider"/>
          <div className="rail-heading"><span>PROJECT FILES</span><button className="tiny-icon" onClick={() => fileInputRef.current?.click()} aria-label="Import files"><Plus size={15}/></button></div>
          {(["html","css","js"] as Tab[]).map(tab => {
            const Icon = iconFor[tab];
            return <button key={tab} className={`file-item ${activeTab===tab && !templateOpen ? "file-active" : ""}`} onClick={() => {setActiveTab(tab);setTemplateOpen(false);}}><Icon size={15}/><span>index.{tab}</span><span className="file-dot"/></button>;
          })}
          <div className="rail-spacer"/>
          <div className="project-card">
            <div className="project-card-top"><div className="project-avatar"><Command size={16}/></div><span className="local-badge">LOCAL</span></div>
            <label htmlFor="project-name">PROJECT NAME</label>
            <input id="project-name" value={projectName} maxLength={50} onChange={e=>setProjectName(e.target.value)} />
            <div className="project-card-bottom"><Save size={13}/><span>Saved in this browser</span></div>
          </div>
          {!sidebarOpen && <button className="reopen-rail" onClick={()=>setSidebarOpen(true)} aria-label="Open workspace"><PanelLeftOpen size={17}/></button>}
        </aside>

        <section className="main-workspace">
          {templateOpen ? (
            <div className="template-page">
              <div className="page-heading"><div><div className="eyebrow">START WITH A SPARK</div><h1>Template library<span>.</span></h1><p>Pick a starting point. Make it yours.</p></div><button className="quiet-button" onClick={()=>setTemplateOpen(false)}><X size={15}/> Close</button></div>
              <div className="search-field"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search templates, styles, components..." /><kbd>⌘ K</kbd></div>
              <div className="template-grid">{filteredTemplates.map(t=><button key={t.id} className="template-card" onClick={()=>loadTemplate(t)}><div className={`template-thumb thumb-${t.id}`}><div className="thumb-window"><div className="thumb-dots"><i/><i/><i/></div><div className="thumb-art"><b>{t.id==="studio"?"forma.":t.id==="saas"?"northstar":t.id==="login"?"Welcome back":t.name}</b><span/><span/><span/></div></div><span className="template-category">{t.category}</span></div><div className="template-meta"><strong>{t.name}</strong><span>{t.description}</span></div><span className="template-arrow">↗</span></button>)}</div>
              {filteredTemplates.length===0 && <div className="empty-state">No templates found. Try another search.</div>}
            </div>
          ) : effectOpen ? (
            <div className="effect-page"><div className="eyebrow">SMALL DETAILS. BIG FEELINGS.</div><h1>Effect lab<span>.</span></h1><p className="page-intro">Add reusable CSS effects to your project. Then apply the class to any HTML element.</p><div className="effect-grid">{[{name:"Glass card",desc:"Blurred translucent surface",className:"glass-card"},{name:"Soft glow",desc:"Subtle ambient shadow",className:"soft-glow"},{name:"Gradient text",desc:"Soft green editorial gradient",className:"gradient-text"},{name:"3D hover",desc:"Perspective on hover",className:"tilt-card"},{name:"Shimmer",desc:"Animated light sweep",className:"shimmer"},{name:"Floating",desc:"Gentle vertical movement",className:"floating"}].map((e,i)=><div className="effect-card" key={e.name}><div className={`effect-demo demo-${i}`}><span className={i===2?"gradient-text":i===4?"shimmer":i===5?"floating":""}>{i===0?"A little transparency":i===1?"Soft presence":i===2?"Color in type":i===3?"Move with intent":i===4?"A passing light":"Easy does it"}</span></div><div className="effect-info"><div><strong>{e.name}</strong><small>{e.desc}</small></div><button className="small-action" onClick={()=>applyEffect(e.name)}>Add CSS <Plus size={13}/></button></div></div>)}</div></div>
          ) : (
            <>
              <div className="project-toolbar">
                <div className="breadcrumbs"><span>Projects</span><span className="crumb-sep">/</span><strong>{projectName || "Untitled Project"}</strong><span className="dirty-dot"/></div>
                <div className="toolbar-actions"><button className="toolbar-button" onClick={resetCode} title="Reset starter"><RotateCcw size={15}/><span>Reset</span></button><button className="toolbar-button run-button" onClick={runPreview}><Play size={14} fill="currentColor"/><span>Run preview</span></button></div>
              </div>
              <div className="mobile-pane-switch"><button className={mobilePane==="editor"?"pane-active":""} onClick={()=>setMobilePane("editor")}><Code2 size={14}/> Editor</button><button className={mobilePane==="preview"?"pane-active":""} onClick={()=>setMobilePane("preview")}><Eye size={14}/> Preview</button></div>
              <div className={`editor-preview ${mobilePane==="preview"?"show-preview":"show-editor"}`}>
                <section className="editor-panel">
                  <div className="panel-title"><div className="panel-title-left"><span className="panel-kicker">SOURCE</span><span className="panel-title-text">Code editor</span></div><div className="panel-title-actions"><button className="tiny-icon" title="Import code" onClick={()=>setImportOpen(true)}><FolderOpen size={15}/></button><button className="tiny-icon" title="Copy current file" onClick={async()=>{await navigator.clipboard?.writeText(code[activeTab]);notify("Code copied");}}><Copy size={14}/></button></div></div>
                  <div className="editor-tabs">{(["html","css","js"] as Tab[]).map(tab=>{const Icon=iconFor[tab];return <button key={tab} className={`editor-tab ${activeTab===tab?"tab-active":""}`} onClick={()=>setActiveTab(tab)}><Icon size={14}/><span>{tab==="js"?"script.js":`index.${tab}`}</span>{activeTab===tab&&<i/>}</button>})}<span className="editor-spacer"/><span className="language-label">{activeTab==="js"?"JavaScript":activeTab.toUpperCase()}</span></div>
                  <div className="code-area"><div className="line-numbers" aria-hidden="true">{Array.from({length:Math.max(1,code[activeTab].split("\n").length)},(_,i)=><span key={i}>{i+1}</span>)}</div><textarea spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" aria-label={`${activeTab.toUpperCase()} source code`} value={code[activeTab]} onChange={e=>updateCode(activeTab,e.target.value)} onKeyDown={e=>{if(e.key==="Tab"){e.preventDefault();const target=e.currentTarget;const start=target.selectionStart;const end=target.selectionEnd;const value=code[activeTab];updateCode(activeTab,value.slice(0,start)+"  "+value.slice(end));requestAnimationFrame(()=>{target.selectionStart=target.selectionEnd=start+2;});}if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();runPreview();}}}/></div>
                  <div className="editor-status"><span><span className="status-dot"/>{activeTab==="js"?"JavaScript":activeTab==="css"?"CSS":"HTML"}</span><span>UTF-8</span><span>{code[activeTab].split("\n").length} lines</span><span className="status-right">Spaces: 2</span></div>
                </section>
                <section className="preview-panel">
                  <div className="panel-title"><div className="panel-title-left"><span className="panel-kicker">OUTPUT</span><span className="panel-title-text">Live preview</span><span className="live-pill"><i/> LIVE</span></div><div className="panel-title-actions"><button className="tiny-icon" title="Refresh preview" onClick={runPreview}><RotateCcw size={14}/></button><button className="tiny-icon" title="Fullscreen preview" onClick={()=>setIsFullscreen(true)}><Maximize2 size={14}/></button></div></div>
                  <div className="preview-toolbar"><div className="preview-url"><span className="url-lock">⌘</span><span>localhost / preview</span></div><div className="device-switch"><button className={device==="desktop"?"device-active":""} onClick={()=>setDevice("desktop")} title="Desktop preview"><Monitor size={14}/></button><button className={device==="tablet"?"device-active":""} onClick={()=>setDevice("tablet")} title="Tablet preview"><Tablet size={14}/></button><button className={device==="mobile"?"device-active":""} onClick={()=>setDevice("mobile")} title="Mobile preview"><Smartphone size={14}/></button></div></div>
                  <div className="preview-stage"><div className={`preview-frame frame-${device}`}><iframe key={previewKey} ref={iframeRef} title="PIXELFORGE live preview" sandbox="allow-scripts allow-forms allow-modals allow-popups" srcDoc={documentHtml} /></div></div>
                  <div className="preview-footer"><span><span className="status-dot"/> Preview ready</span><button onClick={()=>setConsoleOpen(v=>!v)}><Terminal size={13}/> Console <span className="console-count">{consoleLines.filter(l=>l.level==="error").length||""}</span><ChevronDown size={13} className={consoleOpen?"rotate-icon":""}/></button></div>
                  {consoleOpen&&<div className="console-panel"><div className="console-head"><span><Terminal size={13}/> Console output</span><button onClick={()=>setConsoleLines([])}><X size={13}/> Clear</button></div>{consoleLines.length===0?<div className="console-empty">No messages. Run your code to see output here.</div>:consoleLines.map((line,i)=><div key={i} className={`console-line console-${line.level}`}><span>{line.time}</span><p>{line.values.join(" ")}</p></div>)}</div>}
                </section>
              </div>
            </>
          )}
          <footer className="statusbar"><div><span className="status-dot"/><span>PIXELFORGE</span><span className="status-divider">/</span><span>{templateOpen?"Template library":effectOpen?"Effect lab":"Playground"}</span></div><div className="statusbar-right"><span><CircleHelp size={13}/> Help</span><span>Made for makers <Sparkles size={12}/></span></div></footer>
        </section>
      </div>

      {toast&&<div className="toast"><span className="toast-icon"><Check size={14}/></span>{toast}</div>}

      {importOpen&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setImportOpen(false);}}><section className="modal"><div className="modal-head"><div><span className="eyebrow">BRING YOUR WORK</span><h2>Import code</h2></div><button className="tiny-icon" onClick={()=>setImportOpen(false)}><X size={17}/></button></div><p>Choose one or more HTML, CSS, or JavaScript files. Selected files replace their matching editor tabs.</p><button className="dropzone" onClick={()=>fileInputRef.current?.click()}><FolderOpen size={24}/><strong>Choose code files</strong><span>.html · .css · .js</span></button><input ref={fileInputRef} className="hidden-input" type="file" accept=".html,.css,.js,text/html,text/css,application/javascript" multiple onChange={e=>{void importFiles(e.target.files);setImportOpen(false);}}/><div className="modal-actions"><button className="quiet-button" onClick={()=>setImportOpen(false)}>Cancel</button><button className="primary-button" onClick={()=>fileInputRef.current?.click()}>Browse files <ChevronDown size={14}/></button></div></section></div>}

      {isFullscreen&&<div className="fullscreen-backdrop"><div className="fullscreen-top"><span><Eye size={16}/> Preview fullscreen</span><button className="quiet-button" onClick={()=>setIsFullscreen(false)}><X size={16}/> Close</button></div><iframe title="Fullscreen preview" sandbox="allow-scripts allow-forms allow-modals allow-popups" srcDoc={documentHtml}/></div>}
    </main>
  );
}
