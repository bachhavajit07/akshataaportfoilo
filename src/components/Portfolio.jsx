import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  User, BookOpen, Mail, FolderOpen, Award, BadgeCheck, FileText,
  ScrollText, Menu, X, Search, Moon, Sun, ArrowUp, Lock, Unlock,
  Download, Printer, ExternalLink, Play, Music, Image as ImageIcon,
  Archive, Presentation, ZoomIn, Plus, Trash2, ShieldCheck, Delete,
} from "lucide-react";

/* ============================================================
   AKSHATAWORKS.com
   Single-file React implementation of the portfolio.
   Palette: #FFF6D5 bg · #102542 text · #EFBF04 accent · white cards
   Type: Playfair Display (headings) · Poppins (body) · Inter (UI)
   ============================================================ */

/* ---------------------------- CONTENT ---------------------------- */

const PROFILE = {
  name: "Akshata",
  tagline: "Design strategist working where research, systems and craft meet.",
  intro:
    "I build products that are clear before they are clever. Six years across service design, design systems and applied AI — currently shaping strategic design management practice.",
  photo:
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80&auto=format&fit=crop",
  email: "hello@akshataworks.com",
  linkedin: "https://linkedin.com/in/akshata",
  github: "https://github.com/akshata",
  phone: "+91 98765 43210",
};

const TIMELINE = [
  { year: "2026", title: "Design Strategy Lead", org: "Independent practice", note: "Systems, research, AI product direction." },
  { year: "2024", title: "Senior Product Designer", org: "Fintech, Bengaluru", note: "Owned the design system across 4 squads." },
  { year: "2022", title: "Product Designer", org: "SaaS, Pune", note: "0→1 onboarding; activation up 31%." },
  { year: "2020", title: "M.Des, Interaction Design", org: "Design school", note: "Thesis on decision-support interfaces." },
];

const SKILLS = [
  { label: "Design systems", value: 94 },
  { label: "User research", value: 88 },
  { label: "Interaction design", value: 91 },
  { label: "Design ops / strategy", value: 82 },
  { label: "Prototyping (code)", value: 76 },
  { label: "Applied AI / LLM tooling", value: 71 },
];

const TOOLS = ["Figma", "Framer", "Rive", "Notion", "Miro", "React", "Tailwind", "Supabase", "Python"];

const SOP_TEXT = [
  "There is a moment in every project where the research stops being data and starts being a decision. I have spent six years learning to recognise it, and I want to spend the next stage of my career learning to design the systems that make that moment happen sooner, and more honestly, for the people who have to live with the result.",
  "My route into design was oblique. I trained as an engineer, and my first year of work was spent instrumenting a payments funnel — counting where people fell out of it. Numbers told me where. They never told me why. The why arrived only when I sat with fourteen users in a Pune coworking space and watched them read a confirmation screen they did not believe. That gap between measurement and meaning has organised everything I have done since.",
  "At my last role I inherited a design system that nobody used. Rather than rebuild it, I spent a quarter interviewing the engineers who ignored it. The system was not badly made; it was badly governed. We rewrote the contribution model before we touched a single component, and adoption moved from 23% to 87% in two releases. Design management, I learned, is mostly the design of agreements.",
  "I am applying because I want to formalise that instinct. My aim is not to leave craft behind for strategy, but to make strategy something craftspeople can hold. I want to study how design organisations make decisions under uncertainty, how AI changes the cost of exploration, and what stays irreducibly human when generation becomes cheap.",
  "What I bring is a practitioner's suspicion of clean answers, a habit of writing things down until they become simple, and the patience to sit with a problem past the point where it is interesting. What I want in return is rigour, disagreement, and people who will tell me when I am wrong.",
];

const LORS = [
  { id: 1, name: "Dr. Meera Rao", role: "Professor of Interaction Design", rel: "Thesis advisor, 2019–2020", kind: "pdf" },
  { id: 2, name: "Rohit Menon", role: "VP Product, fintech", rel: "Direct manager, 2022–2024", kind: "pdf" },
  { id: 3, name: "Sarah Lindqvist", role: "Head of Design Systems", rel: "Peer collaborator, 2023", kind: "image" },
];

const PROJECTS = [
  {
    id: "p1", title: "Ledger", year: 2026, category: "Product", featured: true, password: "1947",
    cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop",
    short: "A decision-support surface for treasury teams moving money they cannot see.",
    stack: ["React", "D3", "Supabase"], tags: ["Fintech", "Data viz", "0→1"],
    body: "Treasury operators reconcile positions across eleven systems. Ledger collapses them into a single reversible timeline: every balance is a claim, every claim has a provenance, and any figure can be expanded until you reach the raw event that produced it. Shipped to 400 internal users; reconciliation time fell from 40 minutes to 6.",
    files: [
      { name: "Case study", ext: "pdf" },
      { name: "Board walkthrough", ext: "pptx" },
      { name: "Prototype recording", ext: "mp4" },
    ],
  },
  {
    id: "p2", title: "Quietfield", year: 2025, category: "Research", featured: true, password: "2024",
    cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80&auto=format&fit=crop",
    short: "Twelve weeks of field research on how rural clinics record what they cannot measure.",
    stack: ["Field research", "Service design"], tags: ["Health", "Research"],
    body: "Nine clinics, three states, 61 interviews. The finding that mattered: staff kept a second, unofficial record because the official one had no field for uncertainty. We designed the uncertainty in. Adoption of the digital record went from performative to actual.",
    files: [
      { name: "Research report", ext: "pdf" },
      { name: "Interview excerpts", ext: "mp3" },
      { name: "Field photography", ext: "png" },
    ],
  },
  {
    id: "p3", title: "Northlight", year: 2025, category: "Design system", featured: false, password: "0031",
    cover: "https://images.unsplash.com/photo-1618004912476-29818d81ae2e?w=900&q=80&auto=format&fit=crop",
    short: "A governance model disguised as a component library.",
    stack: ["Figma", "React", "Tokens"], tags: ["Systems", "Design ops"],
    body: "Northlight's contribution model made it cheaper to propose a component than to fork one. That was the entire intervention. Adoption: 23% → 87% across two releases.",
    files: [{ name: "System documentation", ext: "pdf" }, { name: "Token architecture", ext: "zip" }],
  },
  {
    id: "p4", title: "Slowread", year: 2024, category: "Product", featured: false, password: "",
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&q=80&auto=format&fit=crop",
    short: "A reading tool that hides the scrollbar until you have finished the paragraph.",
    stack: ["Next.js", "Tailwind"], tags: ["Side project", "Typography"],
    body: "Built in a weekend, used daily for two years. The constraint — no progress indicator until you commit to the paragraph — turned out to be the whole product.",
    files: [{ name: "Design notes", ext: "pdf" }],
  },
];

const CERTIFICATES = [
  { id: 1, title: "Design Leadership Intensive", issuer: "IDEO U", year: 2025, img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600&q=80&auto=format&fit=crop" },
  { id: 2, title: "Applied Machine Learning", issuer: "IIT Madras", year: 2024, img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80&auto=format&fit=crop" },
  { id: 3, title: "Accessibility Foundations", issuer: "Deque University", year: 2023, img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80&auto=format&fit=crop" },
];

const CERTIFICATIONS = [
  { id: 1, title: "Certified Professional in Accessibility Core Competencies", org: "IAAP", date: "March 2024", cid: "CPACC-2024-88213", link: "#" },
  { id: 2, title: "Professional Scrum Product Owner I", org: "Scrum.org", date: "August 2023", cid: "PSPO-441027", link: "#" },
  { id: 3, title: "Google UX Design Professional", org: "Google", date: "January 2022", cid: "GUX-2022-10554", link: "#" },
];

const NAV = [
  { id: "about", label: "About Me", Icon: User },
  { id: "sop", label: "Statement of Purpose", Icon: ScrollText },
  { id: "lor", label: "Letter of Recommendation (LOR)", Icon: BookOpen },
  { id: "projects", label: "Projects", Icon: FolderOpen },
  { id: "certificates", label: "Certificates", Icon: Award },
  { id: "certifications", label: "Certifications", Icon: BadgeCheck },
  { id: "resume", label: "Resume", Icon: FileText },
  { id: "contact", label: "Contact", Icon: Mail },
];

/* ---------------------------- STYLES ---------------------------- */

const CSS = `

:root{
  --bg:#FFF6D5; --ink:#102542; --accent:#EFBF04; --card:#FFFFFF;
  --muted:rgba(16,37,66,.62); --line:rgba(16,37,66,.10); --shadow:rgba(16,37,66,.08);
}
.aw.dark{
  --bg:#0B182B; --ink:#F3EEDC; --accent:#EFBF04;
  --card:#12233D; --muted:rgba(243,238,220,.60); --line:rgba(243,238,220,.12); --shadow:rgba(0,0,0,.35);
}
.aw{ background:var(--bg); color:var(--ink); font-family:var(--font-body),system-ui,sans-serif;
  min-height:100vh; overflow-x:hidden; transition:background .5s ease,color .5s ease; }
.aw h1,.aw h2,.aw h3,.aw .display{ font-family:var(--font-display),Georgia,serif; font-weight:700; letter-spacing:-.01em; }
.aw .ui{ font-family:var(--font-ui),system-ui,sans-serif; }

@keyframes awFade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes awBlob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(24px,-18px) scale(1.06)}}
.fade{ animation:awFade .7s cubic-bezier(.22,1,.36,1) both; }
@media (prefers-reduced-motion:reduce){ .fade{animation:none} .blob{animation:none} * {transition:none!important} }

.blob{ position:absolute; border-radius:50%; filter:blur(70px); opacity:.35; animation:awBlob 14s ease-in-out infinite; pointer-events:none; }

.aw a{ color:inherit; }
.aw button:focus-visible,.aw a:focus-visible,.aw input:focus-visible,.aw textarea:focus-visible{
  outline:2px solid var(--accent); outline-offset:3px; border-radius:6px; }

.card{ background:var(--card); border:1px solid var(--line); border-radius:18px;
  box-shadow:0 1px 2px var(--shadow); transition:transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s; }
.card:hover{ transform:translateY(-4px); box-shadow:0 18px 40px -18px var(--shadow); }

.btn{ font-family:var(--font-ui),sans-serif; font-weight:500; font-size:14px; background:var(--ink); color:var(--bg);
  border:none; border-radius:999px; padding:11px 20px; cursor:pointer; display:inline-flex; align-items:center;
  gap:8px; transition:background .25s, color .25s, transform .2s; }
.btn:hover{ background:var(--accent); color:#102542; transform:translateY(-1px); }
.btn.ghost{ background:transparent; color:var(--ink); border:1px solid var(--line); }
.btn.ghost:hover{ background:var(--accent); color:#102542; }

.shell{ display:flex; min-height:100vh; }
.side{ width:288px; flex:none; position:sticky; top:0; height:100vh; overflow-y:auto;
  border-right:1px solid var(--line); padding:32px 20px; background:var(--bg); z-index:40; }
.main{ flex:1; min-width:0; padding:48px 40px 96px; }
@media(max-width:900px){
  .side{ position:fixed; inset:0 auto 0 0; transform:translateX(-100%); transition:transform .4s cubic-bezier(.22,1,.36,1); width:280px; }
  .side.open{ transform:none; box-shadow:0 0 60px var(--shadow); }
  .main{ padding:84px 20px 80px; }
}
.navitem{ display:flex; align-items:center; gap:12px; width:100%; padding:11px 14px; border-radius:12px;
  border:none; background:transparent; color:var(--muted); font-family:var(--font-ui),sans-serif; font-size:14px;
  cursor:pointer; text-align:left; position:relative; line-height:1.35;
  transition:color .2s, background .2s; }
.navitem svg{ flex:none; }
.navitem:hover{ color:var(--ink); background:rgba(239,191,4,.14); }
.navitem.active{ color:var(--ink); background:rgba(239,191,4,.22); font-weight:600; }
.navitem.active::before{ content:''; position:absolute; left:0; top:22%; bottom:22%; width:3px;
  border-radius:3px; background:var(--accent); }

.grid{ display:grid; gap:22px; }
.g2{ grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); }
.g3{ grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); }
.muted{ color:var(--muted); }
.eyebrow{ font-family:var(--font-ui),sans-serif; font-size:11px; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); }
.chip{ font-family:var(--font-ui),sans-serif; font-size:11px; padding:4px 10px; border-radius:999px;
  border:1px solid var(--line); color:var(--muted); }
.bar{ height:5px; border-radius:99px; background:var(--line); overflow:hidden; }
.bar > i{ display:block; height:100%; background:var(--accent); border-radius:99px; transition:width 1.1s cubic-bezier(.22,1,.36,1); }
.input{ width:100%; background:var(--card); border:1px solid var(--line); border-radius:12px; padding:12px 14px;
  color:var(--ink); font-family:var(--font-body),sans-serif; font-size:14px; }
.key{ height:56px; border-radius:14px; border:1px solid var(--line); background:var(--card); color:var(--ink);
  font-family:var(--font-ui),sans-serif; font-size:19px; cursor:pointer; transition:background .18s,transform .12s; }
.key:active{ transform:scale(.95); }
.key:hover{ background:var(--accent); color:#102542; }
.progress{ position:fixed; top:0; left:0; height:3px; background:var(--accent); z-index:60; transition:width .1s linear; }
.lightbox{ position:fixed; inset:0; background:rgba(16,37,66,.86); z-index:80; display:flex; align-items:center;
  justify-content:center; padding:24px; animation:awFade .3s both; }
@media print{ .side,.noprint{ display:none !important } .main{ padding:0 } .aw{ background:#fff } }
`;

/* ---------------------------- HELPERS ---------------------------- */

const FILE_ICON = { pdf: FileText, pptx: Presentation, ppt: Presentation, mp4: Play, mov: Play, mp3: Music, wav: Music, png: ImageIcon, jpg: ImageIcon, jpeg: ImageIcon, zip: Archive };

function readingTime(paras) {
  const words = paras.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

/* Hand-drawn heart, drawn as an irregular stroke rather than a glyph. */
function HandHeart() {
  return (
    <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true" style={{ verticalAlign: "-4px", marginLeft: 8 }}>
      <path d="M13 21.4C10.2 19 4.6 15.3 2.7 11.4 1 8 2.6 3.9 6.4 3.2c2.5-.5 4.9 1 6.3 3.2C14.4 4 16.9 2.6 19.4 3.4c3.7 1.1 4.6 5.1 3 8.3-1.9 3.7-7 7.2-9.4 9.7Z"
        stroke="#102542" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.8 6.5c-1.3.7-1.7 2.2-1.2 3.6" stroke="#102542" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

/* ---------------------------- SECTIONS ---------------------------- */

function Hero({ onStart }) {
  return (
    <div style={{ position: "relative", padding: "40px 0 64px" }}>
      <div className="blob" style={{ width: 320, height: 320, background: "var(--accent)", top: -60, right: -40 }} />
      <div className="blob" style={{ width: 240, height: 240, background: "#102542", opacity: .12, bottom: -40, left: -60, animationDelay: "3s" }} />
      <div style={{ position: "relative", textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
        <p className="eyebrow fade" style={{ animationDelay: ".05s" }}>Welcome to my portfolio</p>
        <h1 className="fade" style={{ fontSize: "clamp(56px,11vw,132px)", lineHeight: .92, margin: "18px 0 22px", animationDelay: ".15s" }}>
          Akshata
        </h1>
        <p className="fade muted" style={{ fontSize: 17, lineHeight: 1.75, animationDelay: ".3s" }}>{PROFILE.intro}</p>
        <div className="fade" style={{ marginTop: 32, animationDelay: ".45s" }}>
          <button className="btn" onClick={onStart}>See the work <FolderOpen size={15} /></button>
        </div>
      </div>
    </div>
  );
}

function About() {
  const [shown, setShown] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShown(true), 200); return () => clearTimeout(t); }, []);
  return (
    <div className="fade">
      <p className="eyebrow">About</p>
      <h2 style={{ fontSize: "clamp(32px,5vw,52px)", margin: "10px 0 28px" }}>{PROFILE.tagline}</h2>

      <div className="grid g2" style={{ marginBottom: 44 }}>
        <img src={PROFILE.photo} alt="Akshata" loading="lazy"
          style={{ width: "100%", height: 340, objectFit: "cover", borderRadius: 18, border: "1px solid var(--line)" }} />
        <div>
          <p style={{ lineHeight: 1.8, marginTop: 0 }}>
            I work in the space between research and shipped software. Trained as an engineer, retrained as a designer,
            now interested in how design organisations make decisions when the evidence is incomplete — which is always.
          </p>
          <p className="muted" style={{ lineHeight: 1.8 }}>
            Based in India. Currently writing about design governance and the cost of exploration under generative tooling.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
            {TOOLS.map(t => <span key={t} className="chip">{t}</span>)}
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: 24, marginBottom: 18 }}>Skills</h3>
      <div className="grid g2" style={{ marginBottom: 48 }}>
        {SKILLS.map(s => (
          <div key={s.label}>
            <div className="ui" style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 8 }}>
              <span>{s.label}</span><span className="muted">{s.value}</span>
            </div>
            <div className="bar"><i style={{ width: shown ? `${s.value}%` : 0 }} /></div>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: 24, marginBottom: 22 }}>Career</h3>
      <div style={{ borderLeft: "1px solid var(--line)", paddingLeft: 26 }}>
        {TIMELINE.map(t => (
          <div key={t.year} style={{ position: "relative", paddingBottom: 30 }}>
            <span style={{ position: "absolute", left: -32, top: 7, width: 11, height: 11, borderRadius: 99, background: "var(--accent)", border: "2px solid var(--bg)" }} />
            <p className="eyebrow" style={{ margin: 0 }}>{t.year}</p>
            <p style={{ margin: "4px 0 2px", fontWeight: 500 }}>{t.title}</p>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>{t.org} — {t.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SOP() {
  const [pct, setPct] = useState(0);
  const ref = useRef(null);
  const [focus, setFocus] = useState(false);
  useEffect(() => {
    const el = ref.current?.closest(".main");
    if (!el) return;
    const on = () => {
      const total = el.scrollHeight - el.clientHeight;
      setPct(total > 0 ? Math.min(100, (el.scrollTop / total) * 100) : 0);
    };
    el.addEventListener("scroll", on); on();
    return () => el.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fade" ref={ref}>
      <div className="progress" style={{ width: `${pct}%` }} />
      <p className="eyebrow">Statement of purpose</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 12px" }}>Why I want to study design management</h2>
      <p className="muted ui" style={{ fontSize: 13 }}>{readingTime(SOP_TEXT)} min read · 2026</p>

      <div className="noprint" style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "22px 0 36px" }}>
        <button className="btn ghost" onClick={() => setFocus(f => !f)}><BookOpen size={15} />{focus ? "Exit reading mode" : "Reading mode"}</button>
        <button className="btn ghost" onClick={() => window.print()}><Printer size={15} />Print</button>
        <button className="btn"><Download size={15} />Download PDF</button>
      </div>

      <article style={{ maxWidth: focus ? 620 : 760, margin: focus ? "0 auto" : 0, fontSize: focus ? 19 : 17, lineHeight: 1.95, transition: "all .5s cubic-bezier(.22,1,.36,1)" }}>
        {SOP_TEXT.map((p, i) => (
          <p key={i} style={{ marginBottom: 26 }}>
            {i === 0 ? <span className="display" style={{ float: "left", fontSize: 62, lineHeight: .8, paddingRight: 12, paddingTop: 6, color: "var(--accent)" }}>{p[0]}</span> : null}
            {i === 0 ? p.slice(1) : p}
          </p>
        ))}
      </article>
    </div>
  );
}

function LOR() {
  return (
    <div className="fade">
      <p className="eyebrow">Letter of Recommendation (LOR)</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 32px" }}>Three people who watched me work</h2>
      <div className="grid g2">
        {LORS.map(l => (
          <article key={l.id} className="card" style={{ padding: 26 }}>
            <div style={{ height: 130, borderRadius: 12, background: "linear-gradient(140deg,rgba(239,191,4,.22),rgba(16,37,66,.06))", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
              <ScrollText size={30} strokeWidth={1.3} color="var(--ink)" />
            </div>
            <h3 style={{ fontSize: 21, margin: "0 0 4px" }}>{l.name}</h3>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>{l.role}</p>
            <p className="muted ui" style={{ fontSize: 12, marginTop: 6 }}>{l.rel}</p>
            <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
              <button className="btn ghost"><ZoomIn size={14} />Open</button>
              <button className="btn ghost"><Download size={14} />Download</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Keypad({ onSubmit, error, onCancel, title }) {
  const [val, setVal] = useState("");
  const press = k => setVal(v => (v.length < 6 ? v + k : v));
  return (
    <div className="card" style={{ maxWidth: 320, margin: "60px auto", padding: 28, textAlign: "center" }}>
      <Lock size={26} strokeWidth={1.4} />
      <h3 style={{ fontSize: 21, margin: "14px 0 4px" }}>{title}</h3>
      <p className="muted" style={{ fontSize: 13, margin: 0 }}>Enter the numeric passcode.</p>
      <div className="ui" style={{ display: "flex", justifyContent: "center", gap: 10, margin: "24px 0" }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} style={{ width: 13, height: 13, borderRadius: 99, background: val[i] ? "var(--ink)" : "transparent", border: "1.5px solid var(--line)" }} />
        ))}
      </div>
      {error && <p style={{ color: "#c0392b", fontSize: 13, marginTop: -12 }}>That passcode doesn't match. Try again.</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => <button key={n} className="key" onClick={() => press(String(n))}>{n}</button>)}
        <button className="key" onClick={() => setVal(v => v.slice(0, -1))} aria-label="Delete"><Delete size={17} style={{ margin: "0 auto" }} /></button>
        <button className="key" onClick={() => press("0")}>0</button>
        <button className="key" onClick={() => onSubmit(val)} aria-label="Unlock"><Unlock size={17} style={{ margin: "0 auto" }} /></button>
      </div>
      <button className="btn ghost" style={{ marginTop: 18 }} onClick={onCancel}>Back to projects</button>
    </div>
  );
}

function FilePreview({ f }) {
  const Icon = FILE_ICON[f.ext] || FileText;
  return (
    <button className="card" style={{ padding: 0, overflow: "hidden", textAlign: "left", cursor: "pointer", border: "1px solid var(--line)" }}>
      <div style={{ height: 96, background: "linear-gradient(140deg,rgba(239,191,4,.20),rgba(16,37,66,.05))", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={26} strokeWidth={1.3} color="var(--ink)" />
      </div>
      <div style={{ padding: "14px 16px" }}>
        <p className="ui" style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{f.name}</p>
        <p className="muted ui" style={{ margin: "3px 0 0", fontSize: 11 }}>Opens in place</p>
      </div>
    </button>
  );
}

function Projects({ projects, isAdmin, unlocked, unlock, onDelete, onAdd }) {
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState("All");
  const [err, setErr] = useState(false);
  const cats = ["All", ...new Set(projects.map(p => p.category))];
  const list = filter === "All" ? projects : projects.filter(p => p.category === filter);
  const proj = projects.find(p => p.id === open);

  if (proj) {
    const locked = proj.password && !isAdmin && !unlocked.includes(proj.id);
    if (locked) {
      return <Keypad title={proj.title} error={err} onCancel={() => { setOpen(null); setErr(false); }}
        onSubmit={v => { if (v === proj.password) { unlock(proj.id); setErr(false); } else setErr(true); }} />;
    }
    return (
      <div className="fade">
        <button className="btn ghost" style={{ marginBottom: 26 }} onClick={() => setOpen(null)}>← All projects</button>
        <img src={proj.cover} alt="" loading="lazy" style={{ width: "100%", height: 320, objectFit: "cover", borderRadius: 18 }} />
        <p className="eyebrow" style={{ marginTop: 26 }}>{proj.category} · {proj.year}</p>
        <h2 style={{ fontSize: "clamp(32px,5vw,52px)", margin: "8px 0 16px" }}>{proj.title}</h2>
        <p style={{ fontSize: 18, lineHeight: 1.8, maxWidth: 680 }}>{proj.body}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "22px 0 40px" }}>
          {proj.stack.map(s => <span key={s} className="chip">{s}</span>)}
        </div>
        <h3 style={{ fontSize: 20, marginBottom: 16 }}>Attachments</h3>
        <div className="grid g3">{proj.files.map(f => <FilePreview key={f.name} f={f} />)}</div>
      </div>
    );
  }

  return (
    <div className="fade">
      <p className="eyebrow">Projects</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 24px" }}>Selected work</h2>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 30 }}>
        {cats.map(c => (
          <button key={c} className="btn ghost" onClick={() => setFilter(c)}
            style={filter === c ? { background: "var(--accent)", color: "#102542", borderColor: "transparent" } : {}}>{c}</button>
        ))}
        {isAdmin && <button className="btn" onClick={onAdd}><Plus size={15} />Add project</button>}
      </div>

      <div className="grid g2">
        {list.map(p => (
          <article key={p.id} className="card" style={{ overflow: "hidden", position: "relative" }}>
            {p.featured && <span className="ui" style={{ position: "absolute", top: 14, left: 14, zIndex: 2, background: "var(--accent)", color: "#102542", fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 99 }}>Featured</span>}
            {p.password && !isAdmin && !unlocked.includes(p.id) &&
              <span style={{ position: "absolute", top: 14, right: 14, zIndex: 2, background: "var(--card)", borderRadius: 99, padding: 7 }}><Lock size={13} /></span>}
            <button onClick={() => { setOpen(p.id); setErr(false); }} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%" }}>
              <img src={p.cover} alt="" loading="lazy" style={{ width: "100%", height: 190, objectFit: "cover", display: "block" }} />
              <div style={{ padding: "20px 22px 24px" }}>
                <p className="eyebrow" style={{ margin: 0 }}>{p.category} · {p.year}</p>
                <h3 style={{ fontSize: 24, margin: "8px 0 8px" }}>{p.title}</h3>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.65, margin: 0 }}>{p.short}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 16 }}>
                  {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
            </button>
            {isAdmin && (
              <button className="btn ghost" style={{ margin: "0 22px 20px" }} onClick={() => onDelete(p.id)}>
                <Trash2 size={14} />Delete
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function Certificates() {
  const [zoom, setZoom] = useState(null);
  return (
    <div className="fade">
      <p className="eyebrow">Certificates</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 32px" }}>Coursework and programmes</h2>
      <div className="grid g2">
        {CERTIFICATES.map(c => (
          <article key={c.id} className="card" style={{ overflow: "hidden" }}>
            <button onClick={() => setZoom(c)} style={{ all: "unset", cursor: "zoom-in", display: "block", width: "100%" }}>
              <img src={c.img} alt={c.title} loading="lazy" style={{ width: "100%", height: 170, objectFit: "cover", display: "block" }} />
              <div style={{ padding: "18px 20px 22px" }}>
                <h3 style={{ fontSize: 19, margin: "0 0 4px" }}>{c.title}</h3>
                <p className="muted ui" style={{ margin: 0, fontSize: 13 }}>{c.issuer} · {c.year}</p>
              </div>
            </button>
          </article>
        ))}
      </div>
      {zoom && (
        <div className="lightbox" role="dialog" aria-label={zoom.title} onClick={() => setZoom(null)}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: 760, width: "100%" }}>
            <img src={zoom.img} alt={zoom.title} style={{ width: "100%", borderRadius: 14 }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
              <p className="ui" style={{ color: "#FFF6D5", margin: 0 }}>{zoom.title}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" style={{ background: "#FFF6D5", color: "#102542" }}><Download size={14} />Download</button>
                <button className="btn" style={{ background: "transparent", color: "#FFF6D5", border: "1px solid rgba(255,246,213,.4)" }} onClick={() => setZoom(null)}><X size={14} />Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Certifications() {
  return (
    <div className="fade">
      <p className="eyebrow">Certifications</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 32px" }}>Verifiable credentials</h2>
      <div className="grid g2">
        {CERTIFICATIONS.map(c => (
          <article key={c.id} className="card" style={{ padding: 26, display: "flex", gap: 18 }}>
            <div style={{ flex: "none", width: 50, height: 50, borderRadius: 99, background: "rgba(239,191,4,.25)", display: "grid", placeItems: "center" }}>
              <BadgeCheck size={22} strokeWidth={1.5} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: 19, margin: "0 0 6px", lineHeight: 1.3 }}>{c.title}</h3>
              <p className="muted ui" style={{ margin: 0, fontSize: 13 }}>{c.org} · {c.date}</p>
              <p className="muted ui" style={{ margin: "10px 0 0", fontSize: 12 }}>Credential {c.cid}</p>
              <a className="btn ghost" href={c.link} style={{ marginTop: 16 }}>Verify <ExternalLink size={13} /></a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Resume() {
  return (
    <div className="fade">
      <p className="eyebrow">Resume</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 26px" }}>Curriculum vitae</h2>
      <div className="noprint" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 30 }}>
        <button className="btn"><Download size={15} />Download PDF</button>
        <button className="btn ghost"><Download size={15} />Download ATS version</button>
        <button className="btn ghost" onClick={() => window.print()}><Printer size={15} />Print</button>
      </div>
      <div className="card" style={{ padding: 40, maxWidth: 720 }}>
        <h3 className="display" style={{ fontSize: 30, margin: 0 }}>Akshata</h3>
        <p className="muted ui" style={{ fontSize: 13, marginTop: 4 }}>{PROFILE.email} · {PROFILE.linkedin.replace("https://", "")}</p>
        <hr style={{ border: 0, borderTop: "1px solid var(--line)", margin: "26px 0" }} />
        {TIMELINE.map(t => (
          <div key={t.year} style={{ display: "flex", gap: 22, marginBottom: 20 }}>
            <p className="ui muted" style={{ width: 60, flex: "none", margin: 0, fontSize: 13 }}>{t.year}</p>
            <div>
              <p style={{ margin: 0, fontWeight: 500 }}>{t.title}</p>
              <p className="muted" style={{ margin: "2px 0 0", fontSize: 14 }}>{t.org} — {t.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "", website: "" });
  const [error, setError] = useState("");
  const submit = () => {
    if (form.website) return;                       // honeypot: bots fill hidden fields
    if (!form.name || !form.email.includes("@") || form.msg.length < 8) {
      setError("Add your name, a valid email, and a message of at least a few words.");
      return;
    }
    setError(""); setSent(true);
  };
  return (
    <div className="fade">
      <p className="eyebrow">Contact</p>
      <h2 style={{ fontSize: "clamp(30px,4.6vw,46px)", margin: "10px 0 32px" }}>Say hello</h2>
      <div className="grid g2">
        <div>
          <p style={{ lineHeight: 1.8, marginTop: 0 }}>
            I read everything and reply within a few days. Research collaborations and speaking invitations welcome.
          </p>
          <div className="ui" style={{ display: "grid", gap: 12, fontSize: 14, marginTop: 24 }}>
            <a href={`mailto:${PROFILE.email}`} style={{ display: "flex", gap: 10 }}><Mail size={16} />{PROFILE.email}</a>
            <a href={PROFILE.linkedin} style={{ display: "flex", gap: 10 }}><ExternalLink size={16} />LinkedIn</a>
            <a href={PROFILE.github} style={{ display: "flex", gap: 10 }}><ExternalLink size={16} />GitHub</a>
          </div>
          <button className="btn" style={{ marginTop: 26 }}><Download size={15} />Download resume</button>
        </div>

        <div className="card" style={{ padding: 26 }}>
          {sent ? (
            <div style={{ padding: "40px 0", textAlign: "center" }}>
              <BadgeCheck size={30} strokeWidth={1.4} />
              <p style={{ marginTop: 14 }}>Message sent. I'll reply to {form.email}.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              <input className="input" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <input className="input" placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <textarea className="input" rows={5} placeholder="What are you working on?" value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} />
              <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website}
                onChange={e => setForm({ ...form, website: e.target.value })}
                style={{ position: "absolute", left: -9999, opacity: 0, height: 0 }} />
              {error && <p style={{ color: "#c0392b", fontSize: 13, margin: 0 }}>{error}</p>}
              <button className="btn" onClick={submit}>Send message</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- SHELL ---------------------------- */

export default function AkshataWorks() {
  const [route, setRoute] = useState("home");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [q, setQ] = useState("");
  const [top, setTop] = useState(false);
  const [projects, setProjects] = useState(PROJECTS);
  const [unlocked, setUnlocked] = useState([]);
  const [admin, setAdmin] = useState(false);
  const [mobile, setMobile] = useState(false);
  const mainRef = useRef(null);

  // window is undefined during server render, so measure after mount only
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const t = q.toLowerCase();
    return [
      ...projects.filter(p => (p.title + p.short + p.tags.join()).toLowerCase().includes(t)).map(p => ({ id: "projects", label: p.title })),
      ...NAV.filter(n => n.label.toLowerCase().includes(t)).map(n => ({ id: n.id, label: n.label })),
    ].slice(0, 5);
  }, [q, projects]);

  const go = id => { setRoute(id); setOpen(false); setQ(""); mainRef.current?.scrollTo({ top: 0, behavior: "smooth" }); };

  useEffect(() => {
    const el = mainRef.current;
    const on = () => setTop(el.scrollTop > 400);
    el?.addEventListener("scroll", on);
    return () => el?.removeEventListener("scroll", on);
  }, []);

  const addProject = () => {
    const id = "p" + Date.now();
    setProjects(p => [{
      id, title: "Untitled project", year: new Date().getFullYear(), category: "Product", featured: false,
      password: "", cover: PROJECTS[0].cover, short: "Add a one-line description.", stack: [], tags: ["Draft"],
      body: "Write the case study here.", files: [],
    }, ...p]);
  };

  const view = {
    home: <Hero onStart={() => go("projects")} />,
    about: <About />, sop: <SOP />, lor: <LOR />,
    projects: <Projects projects={projects} isAdmin={admin} unlocked={unlocked}
      unlock={id => setUnlocked(u => [...u, id])} onDelete={id => setProjects(p => p.filter(x => x.id !== id))} onAdd={addProject} />,
    certificates: <Certificates />, certifications: <Certifications />,
    resume: <Resume />, contact: <Contact />,
  }[route];

  return (
    <div className={`aw${dark ? " dark" : ""}`}>
      <style>{CSS}</style>

      <button className="btn noprint" onClick={() => setOpen(o => !o)} aria-label="Menu"
        style={{ position: "fixed", top: 16, left: 16, zIndex: 50, display: mobile ? "inline-flex" : "none" }}>
        {open ? <X size={16} /> : <Menu size={16} />}
      </button>

      <div className="shell">
        <aside className={`side noprint${open ? " open" : ""}`}>
          <button onClick={() => go("home")} style={{ all: "unset", cursor: "pointer", display: "block", textAlign: "center", width: "100%" }}>
            <img src={PROFILE.photo} alt="" style={{ width: 88, height: 88, borderRadius: 99, objectFit: "cover", border: "2px solid var(--accent)" }} />
            <p className="display" style={{ fontSize: 22, margin: "14px 0 2px" }}>Akshata</p>
            <p className="muted ui" style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", margin: 0 }}>Works</p>
          </button>

          <div style={{ position: "relative", margin: "28px 0 18px" }}>
            <Search size={15} style={{ position: "absolute", left: 13, top: 13, opacity: .5 }} />
            <input className="input ui" style={{ paddingLeft: 38, fontSize: 13 }} placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
            {results.length > 0 && (
              <div className="card" style={{ position: "absolute", top: 50, left: 0, right: 0, padding: 6, zIndex: 20 }}>
                {results.map((r, i) => (
                  <button key={i} className="navitem" onClick={() => go(r.id)}>{r.label}</button>
                ))}
              </div>
            )}
          </div>

          <nav style={{ display: "grid", gap: 2 }}>
            {NAV.map(({ id, label, Icon }) => (
              <button key={id} className={`navitem${route === id ? " active" : ""}`} onClick={() => go(id)}>
                <Icon size={16} strokeWidth={1.6} />{label}
              </button>
            ))}
          </nav>

          <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid var(--line)", display: "grid", gap: 2 }}>
            <button className="navitem" onClick={() => setDark(d => !d)}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light mode" : "Dark mode"}
            </button>
            <button className={`navitem${admin ? " active" : ""}`} onClick={() => setAdmin(a => !a)}>
              <ShieldCheck size={16} />{admin ? "Exit admin" : "Admin"}
            </button>
          </div>
        </aside>

        <main className="main" ref={mainRef} style={{ height: "100vh", overflowY: "auto" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            {view}
            <footer style={{ textAlign: "center", marginTop: 110, paddingTop: 40, borderTop: "1px solid var(--line)" }}>
              <p className="display" style={{ fontSize: 34, margin: 0 }}>Thank You<HandHeart /></p>
              <p className="muted ui" style={{ fontSize: 12, marginTop: 10 }}>akshataworks.com · © {new Date().getFullYear()}</p>
            </footer>
          </div>
        </main>
      </div>

      {top && (
        <button className="btn noprint" aria-label="Back to top" onClick={() => mainRef.current.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ position: "fixed", right: 22, bottom: 22, borderRadius: 99, width: 44, height: 44, padding: 0, justifyContent: "center", zIndex: 50 }}>
          <ArrowUp size={17} />
        </button>
      )}
    </div>
  );
}
