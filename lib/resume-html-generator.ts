/**
 * Resume HTML Generator – WYSIWYG source for both preview thumbnails and PDF
 * Generates self-contained HTML with inline styles per template slug
 * Supports glassmorphism toggle, black/white mode, 12 templates
 *
 * This replaces react-pdf renderer for true pixel-perfect PDFs via Puppeteer
 * Web preview (ResumePreview.tsx) should eventually use same generator or render similar JSX
 */

import { Resume, ResumeTemplate } from "@prisma/client";

interface ResumeWithTemplate extends Resume {
  template?: ResumeTemplate | null;
}

export interface DesignConfig {
  glassEnabled?: boolean;
  layout?: "single_column" | "two_column" | "timeline" | "infographic";
  colorScheme?: "color" | "black_white";
  fontFamily?: string;
  accentColor?: string;
  isBlackWhite?: boolean;
}

export function getTemplateSlug(rawId: string | null | undefined, templateName?: string | null): string {
  const raw = (rawId || "").toLowerCase();
  const name = (templateName || "").toLowerCase();

  const candidates = [raw, name].join(" ");

  if (candidates.includes("ats-scannable") || candidates.includes("ats") && candidates.includes("scannable")) return "ats-scannable";
  if (candidates.includes("unesco")) return "unesco";
  if (candidates.includes("timeline")) return "timeline";
  if (candidates.includes("infographic")) return "infographic";
  if (candidates.includes("executive")) return "executive";
  if (candidates.includes("creative")) return "creative";
  if (candidates.includes("professional")) return "professional";
  if (candidates.includes("minimalist")) return "minimalist";
  if (candidates.includes("glass")) return "glass";
  if (candidates.includes("technical")) return "technical";
  if (candidates.includes("academic")) return "academic";
  if (candidates.includes("modern")) return "modern";

  // slug exact match for 12
  const known = ["modern","professional","executive","creative","minimalist","glass","technical","academic","unesco","timeline","infographic","ats-scannable"];
  for (const k of known) {
    if (raw === k) return k;
  }

  return "modern";
}

function esc(str: string): string {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  // Keep as-is if already formatted like 2021, Present, etc
  return esc(dateStr);
}

export function generateResumeHTMLFull(
  resume: ResumeWithTemplate,
  explicitSlug?: string | null,
  designConfig?: DesignConfig
): string {
  const themeColorRaw = resume.colorTheme || designConfig?.accentColor || "#2563eb";
  const isBW = designConfig?.isBlackWhite || designConfig?.colorScheme === "black_white" || explicitSlug === "ats-scannable";
  const themeColor = isBW ? "#000000" : themeColorRaw;
  const glassEnabled = designConfig?.glassEnabled ?? (explicitSlug === "glass");
  const slug = explicitSlug ? getTemplateSlug(explicitSlug, resume.template?.name) : getTemplateSlug(resume.templateId, resume.template?.name);

  const fontFamily = designConfig?.fontFamily || (slug === "technical" ? "Courier, monospace" : slug === "academic" || slug === "professional" || slug === "unesco" ? "Georgia, serif" : "Inter, -apple-system, BlinkMacSystemFont, sans-serif");

  const fullName = esc(resume.fullName || "Your Name");
  const jobTitle = esc(resume.jobTitle || "");
  const email = esc(resume.email || "");
  const phone = esc(resume.phone || "");
  const location = esc(resume.location || "");
  const website = esc(resume.website || "");
  const linkedin = esc(resume.linkedin || "");
  const summary = esc(resume.professionalSummary || resume.profile || "");

  const experiences = (Array.isArray(resume.experiences) ? resume.experiences : []) as any[];
  const educations = (Array.isArray(resume.educations) ? resume.educations : []) as any[];
  const skills = (Array.isArray(resume.skills) ? resume.skills : []) as any[];
  const projects = (Array.isArray(resume.projects) ? resume.projects : []) as any[];

  // Shared base styles – self-contained, no external Tailwind needed for PDF
  const baseStyles = `
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:${fontFamily};background:#fff;color:#1e293b;line-height:1.6;width:794px;min-height:1123px;padding:0;}
    a{color:${themeColor};text-decoration:none}
    .a4{width:794px;min-height:1123px;background:white;padding:0;overflow:hidden}
    .header{padding:40px 40px 20px 40px;border-bottom:3px solid ${themeColor}}
    .name{font-size:32px;font-weight:800;color:${themeColor};text-transform:uppercase;letter-spacing:0.5px;line-height:1.1;margin-bottom:6px}
    .job{font-size:16px;color:#64748b;font-weight:500;margin-bottom:12px}
    .contact{display:flex;flex-wrap:wrap;gap:12px;font-size:11px;color:#475569}
    .section{margin:28px 40px 0 40px}
    .section-title{font-size:13px;font-weight:800;color:${themeColor};text-transform:uppercase;letter-spacing:1.5px;border-bottom:2px solid ${themeColor};padding-bottom:6px;margin-bottom:14px}
    .exp{margin-bottom:18px}
    .exp-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2px}
    .pos{font-size:13px;font-weight:700;color:#1e293b}
    .comp{font-size:11px;font-weight:600;color:#475569}
    .date{font-size:10px;color:#64748b;background:${isBW ? "#f1f5f9" : themeColor + "15"};padding:2px 8px;border-radius:10px}
    .desc{font-size:11px;color:#334155;line-height:1.6;white-space:pre-line;margin-top:4px}
    .skills{display:flex;flex-wrap:wrap;gap:8px}
    .skill{font-size:10px;background:${isBW ? "#f1f5f9" : themeColor + "12"};color:${isBW ? "#334155" : themeColor};padding:4px 10px;border-radius:14px;border:1px solid ${isBW ? "#e2e8f0" : themeColor + "22"};font-weight:500}
    .tag{font-size:10px;background:#f8fafc;border:1px solid #e2e8f0;padding:3px 8px;border-radius:6px;color:#475569}
    .glass-card{background:rgba(255,255,255,0.75);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.4);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,0.06)}
    .two-col{display:flex}
    .sidebar{width:35%;background:${themeColor};color:white;padding:30px}
    .sidebar-executive{width:35%;background:${themeColor}15;color:#1e293b;padding:30px}
    .main{flex:1;padding:30px}
    .sidebar .section-title{color:white;border-bottom-color:rgba(255,255,255,0.3)}
    .sidebar .pos,.sidebar .comp,.sidebar .date,.sidebar .desc{color:white}
    .sidebar .skill{background:rgba(255,255,255,0.18);color:white;border-color:rgba(255,255,255,0.25)}
    .timeline{position:relative;padding-left:24px;border-left:3px solid ${themeColor};margin-left:12px}
    .timeline-dot{position:absolute;left:-10px;top:0;width:16px;height:16px;background:${themeColor};border-radius:50%;border:3px solid white;box-shadow:0 0 0 2px ${themeColor}}
    .infographic-bar{height:10px;background:#e2e8f0;border-radius:5px;overflow:hidden;margin:4px 0}
    .infographic-fill{height:100%;background:${themeColor};border-radius:5px}
    @media print{@page{size:A4;margin:0}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  `;

  // Layout variants
  let bodyInner = "";

  if (slug === "executive" || slug === "creative" || (designConfig?.layout === "two_column" && ["modern","glass"].includes(slug))) {
    const sidebarBg = slug === "executive" ? `${themeColor}15` : themeColor;
    const sidebarClass = slug === "executive" ? "sidebar-executive" : "sidebar";
    bodyInner = `
      <div class="a4 two-col">
        <div class="${sidebarClass}" style="${slug === "executive" ? `background:${sidebarBg}` : `background:${themeColor}`}">
          <div style="text-align:center;margin-bottom:24px">
            <div style="width:80px;height:80px;border-radius:50%;background:${slug === "executive" ? themeColor : "rgba(255,255,255,0.25)"};margin:0 auto 12px;display:flex;align-items:center;justify-content:center;color:${slug === "executive" ? "white" : themeColor};font-size:32px;font-weight:800">${esc(fullName.charAt(0))}</div>
            <div style="font-size:20px;font-weight:800;${slug === "executive" ? `color:${themeColor}` : "color:white"}">${fullName}</div>
            <div style="font-size:12px;margin-top:4px;opacity:0.9;${slug === "executive" ? `color:${themeColor}` : "color:white"}">${jobTitle}</div>
          </div>
          <div class="section" style="margin:0">
            <div class="section-title">Contact</div>
            ${email ? `<div style="font-size:10px;margin-bottom:6px">✉ ${email}</div>` : ""}
            ${phone ? `<div style="font-size:10px;margin-bottom:6px">☎ ${phone}</div>` : ""}
            ${location ? `<div style="font-size:10px;margin-bottom:6px">📍 ${location}</div>` : ""}
            ${linkedin ? `<div style="font-size:10px;margin-bottom:6px">🔗 ${linkedin.replace(/^https?:\/\//, "")}</div>` : ""}
            ${website ? `<div style="font-size:10px;margin-bottom:6px">🌐 ${website.replace(/^https?:\/\//, "")}</div>` : ""}
          </div>
          ${skills.length ? `<div class="section" style="margin-top:20px;margin-left:0;margin-right:0"><div class="section-title">Skills</div><div class="skills">${skills.map((s:any)=>`<span class="skill">${esc(typeof s==="string"?s:s.name)}</span>`).join("")}</div></div>` : ""}
          ${educations.length ? `<div class="section" style="margin-top:20px;margin-left:0;margin-right:0"><div class="section-title">Education</div>${educations.map((e:any)=>`<div class="exp"><div class="pos">${esc(e.school||e.institution||"")}</div><div class="comp">${esc(e.degree||"")}${e.field?` in ${esc(e.field)}`:""}</div><div class="date">${esc(e.startDate||"")} - ${e.current?"Present":esc(e.endDate||"")}</div></div>`).join("")}</div>` : ""}
        </div>
        <div class="main">
          ${summary ? `<div class="section" style="margin:0 0 20px 0"><div class="section-title">Professional Summary</div><div class="desc">${summary}</div></div>` : ""}
          ${experiences.length ? `<div class="section" style="margin:0"><div class="section-title">Experience</div>${experiences.map((ex:any)=>`<div class="exp"><div class="exp-h"><div class="pos">${esc(ex.position||"")}</div><div class="date">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div></div><div class="comp">${esc(ex.company||"")} ${ex.location?`• ${esc(ex.location)}`:""}</div><div class="desc">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
          ${projects.length ? `<div class="section"><div class="section-title">Projects</div>${projects.map((p:any)=>`<div class="exp"><div class="pos">${esc(p.name||"")}</div><div class="desc">${esc(p.description||"")}</div>${p.technologies?.length?`<div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">${(p.technologies as any[]).map((t:string)=>`<span class="tag">${esc(t)}</span>`).join("")}</div>`:""}</div>`).join("")}</div>` : ""}
        </div>
      </div>
    `;
  } else if (slug === "timeline" || designConfig?.layout === "timeline") {
    bodyInner = `
      <div class="a4">
        <div class="header">
          <div class="name">${fullName}</div>
          <div class="job">${jobTitle}</div>
          <div class="contact"><span>${email}</span>${phone?`<span>• ${phone}</span>`:""}${location?`<span>• ${location}</span>`:""}</div>
        </div>
        ${summary ? `<div class="section"><div class="section-title">Summary</div><div class="desc">${summary}</div></div>` : ""}
        <div class="section"><div class="section-title">Experience Timeline</div>
          <div style="margin-top:12px">
          ${experiences.map((ex:any,i:number)=>`
            <div style="position:relative;padding-left:32px;margin-bottom:24px;border-left:3px solid ${themeColor};margin-left:8px">
              <div class="timeline-dot" style="top:${i===0?"0":"6"}px"></div>
              <div class="pos">${esc(ex.position||"")} – ${esc(ex.company||"")}</div>
              <div class="date" style="display:inline-block;margin:4px 0">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div>
              <div class="desc">${esc(ex.description||"")}</div>
            </div>
          `).join("")}
          </div>
        </div>
        ${educations.length ? `<div class="section"><div class="section-title">Education</div>${educations.map((e:any)=>`<div class="exp"><div class="pos">${esc(e.degree||"")} – ${esc(e.school||"")}</div><div class="date">${esc(e.startDate||"")} - ${esc(e.endDate||"")}</div></div>`).join("")}</div>` : ""}
        ${skills.length ? `<div class="section"><div class="section-title">Skills</div><div class="skills">${skills.map((s:any)=>`<span class="skill">${esc(typeof s==="string"?s:s.name)}</span>`).join("")}</div></div>` : ""}
      </div>
    `;
  } else if (slug === "infographic" || designConfig?.layout === "infographic") {
    const levelMap: Record<string, number> = { Beginner: 30, Intermediate: 60, Advanced: 85, Expert: 100 };
    bodyInner = `
      <div class="a4">
        <div style="background:${themeColor};color:white;padding:36px 40px;display:flex;justify-content:space-between;align-items:center">
          <div><div style="font-size:28px;font-weight:800">${fullName}</div><div style="font-size:14px;opacity:0.9;margin-top:4px">${jobTitle}</div></div>
          <div style="width:64px;height:64px;border-radius:50%;background:white;color:${themeColor};display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800">${esc(fullName.charAt(0))}</div>
        </div>
        <div style="padding:20px 40px;display:flex;gap:8px;font-size:10px;color:#64748b"><span>${email}</span>${phone?`<span>• ${phone}</span>`:""}${location?`<span>• ${location}</span>`:""}</div>
        ${summary ? `<div class="section"><div class="section-title">About</div><div class="desc">${summary}</div></div>` : ""}
        <div class="section">
          <div class="section-title">Skills • Infographic</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:8px">
            ${skills.map((s:any)=>{
              const name = typeof s==="string"?s:s.name;
              const level = typeof s==="string"?"Intermediate":s.level||"Intermediate";
              const pct = levelMap[level] || 60;
              return `<div><div style="font-size:11px;font-weight:600;display:flex;justify-content:space-between"><span>${esc(name)}</span><span style="color:#64748b">${esc(level)}</span></div><div class="infographic-bar"><div class="infographic-fill" style="width:${pct}%"></div></div></div>`;
            }).join("")}
          </div>
        </div>
        ${experiences.length ? `<div class="section"><div class="section-title">Experience</div>${experiences.map((ex:any)=>`<div class="exp"><div class="exp-h"><div class="pos">${esc(ex.position||"")} @ ${esc(ex.company||"")}</div><div class="date">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div></div><div class="desc">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
      </div>
    `;
  } else if (slug === "glass") {
    const glassClass = glassEnabled ? "glass-card" : "";
    bodyInner = `
      <div class="a4" style="background:#f8fafc;padding:0">
        <div style="height:140px;background:linear-gradient(135deg,${themeColor} 0%,${themeColor}dd 100%);"></div>
        <div style="margin:-80px 30px 0 30px">
          <div class="${glassClass}" style="background:${glassEnabled?"rgba(255,255,255,0.88)":"white"};padding:24px;border-radius:16px;backdrop-filter:${glassEnabled?"blur(16px)":"none"};border:1px solid ${glassEnabled?"rgba(255,255,255,0.5)":"#e2e8f0"}">
            <div class="name" style="color:#1e293b">${fullName}</div>
            <div class="job" style="color:${themeColor}">${jobTitle}</div>
            <div class="contact" style="margin-top:8px">${email ? `<span>${email}</span>` : ""}${phone ? `<span>• ${phone}</span>` : ""}${location ? `<span>• ${location}</span>` : ""}</div>
          </div>
          <div style="display:flex;gap:20px;margin-top:20px">
            <div style="flex:2">
              ${summary ? `<div class="${glassClass}" style="padding:16px;border-radius:12px;margin-bottom:16px;background:${glassEnabled?"rgba(255,255,255,0.75)":"white"}"><div class="section-title" style="margin:0 0 8px 0;border:none;padding:0">Summary</div><div class="desc">${summary}</div></div>` : ""}
              ${experiences.length ? `<div class="${glassClass}" style="padding:16px;border-radius:12px;background:${glassEnabled?"rgba(255,255,255,0.75)":"white"}"><div class="section-title" style="margin:0 0 8px 0;border:none;padding:0">Experience</div>${experiences.map((ex:any)=>`<div class="exp"><div class="pos">${esc(ex.position||"")}</div><div class="comp">${esc(ex.company||"")} • ${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div><div class="desc">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
            </div>
            <div style="flex:1">
              ${skills.length ? `<div class="${glassClass}" style="padding:16px;border-radius:12px;margin-bottom:16px;background:${glassEnabled?"rgba(255,255,255,0.75)":"white"}"><div class="section-title" style="margin:0 0 8px 0;border:none;padding:0">Skills</div><div class="skills">${skills.map((s:any)=>`<span class="skill">${esc(typeof s==="string"?s:s.name)}</span>`).join("")}</div></div>` : ""}
              ${educations.length ? `<div class="${glassClass}" style="padding:16px;border-radius:12px;background:${glassEnabled?"rgba(255,255,255,0.75)":"white"}"><div class="section-title" style="margin:0 0 8px 0;border:none;padding:0">Education</div>${educations.map((e:any)=>`<div class="exp"><div class="pos">${esc(e.school||"")}</div><div class="comp">${esc(e.degree||"")}</div><div class="date">${esc(e.startDate||"")} - ${esc(e.endDate||"")}</div></div>`).join("")}</div>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (slug === "unesco") {
    // UNESCO Official CV – formal extended fields, tables
    bodyInner = `
      <div class="a4" style="font-family:Georgia, serif">
        <div class="header" style="text-align:center;border-bottom:2px solid ${themeColor}">
          <div class="name" style="font-size:26px">${fullName}</div>
          <div class="job">${jobTitle}</div>
          <div class="contact" style="justify-content:center;margin-top:8px"><span>${email}</span><span>• ${phone}</span><span>• ${location}</span></div>
          <div style="font-size:9px;color:#64748b;margin-top:8px">UNESCO Official CV • Europass Compatible • Formal</div>
        </div>
        <div class="section"><div class="section-title">Personal Information</div>
          <table style="width:100%;font-size:11px;border-collapse:collapse"><tr><td style="padding:4px 8px;background:#f8fafc;width:35%;font-weight:600">Full Name</td><td style="padding:4px 8px">${fullName}</td></tr><tr><td style="padding:4px 8px;background:#f8fafc;font-weight:600">Professional Title</td><td style="padding:4px 8px">${jobTitle}</td></tr><tr><td style="padding:4px 8px;background:#f8fafc;font-weight:600">Email / Phone / Location</td><td style="padding:4px 8px">${email} | ${phone} | ${location}</td></tr></table>
        </div>
        ${summary ? `<div class="section"><div class="section-title">Professional Summary / Objective</div><div class="desc">${summary}</div></div>` : ""}
        ${experiences.length ? `<div class="section"><div class="section-title">Professional Experience</div>${experiences.map((ex:any)=>`<div class="exp"><div style="display:flex;justify-content:space-between"><div class="pos">${esc(ex.position||"")} – ${esc(ex.company||"")}</div><div class="date">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div></div><div class="comp">${esc(ex.location||"")}</div><div class="desc">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
        ${educations.length ? `<div class="section"><div class="section-title">Education & Qualifications</div>${educations.map((e:any)=>`<div class="exp"><div class="pos">${esc(e.degree||"")} – ${esc(e.school||"")}</div><div class="comp">${esc(e.field||"")} ${esc(e.location||"")}</div><div class="date">${esc(e.startDate||"")} - ${esc(e.endDate||"")}</div></div>`).join("")}</div>` : ""}
        ${skills.length ? `<div class="section"><div class="section-title">Competencies & Skills</div><div class="skills">${skills.map((s:any)=>`<span class="skill">${esc(typeof s==="string"?s:s.name)} (${esc(typeof s==="string"?"":s.level||"")})</span>`).join("")}</div></div>` : ""}
        <div class="section"><div class="section-title">Declaration</div><div class="desc" style="font-size:10px;color:#64748b">I hereby declare that the information provided is true and accurate to the best of my knowledge.</div></div>
      </div>
    `;
  } else if (slug === "ats-scannable") {
    // Pure black-white, single column, no graphics, 100% ATS parse
    bodyInner = `
      <div class="a4" style="padding:40px;font-family:Arial, Helvetica, sans-serif;color:#000">
        <div style="border-bottom:2px solid #000;padding-bottom:12px;margin-bottom:20px">
          <div style="font-size:28px;font-weight:800;text-transform:uppercase;letter-spacing:1px">${fullName}</div>
          <div style="font-size:14px;margin-top:4px">${jobTitle}</div>
          <div style="font-size:10px;margin-top:8px">${email} | ${phone} | ${location} | ${linkedin} ${website ? `| ${website}` : ""}</div>
        </div>
        ${summary ? `<div style="margin-bottom:18px"><div style="font-size:12px;font-weight:800;text-transform:uppercase;border-bottom:1px solid #000;padding-bottom:4px;margin-bottom:8px">Professional Summary</div><div style="font-size:11px;line-height:1.6">${summary}</div></div>` : ""}
        ${experiences.length ? `<div style="margin-bottom:18px"><div style="font-size:12px;font-weight:800;text-transform:uppercase;border-bottom:1px solid #000;padding-bottom:4px;margin-bottom:10px">Work Experience</div>${experiences.map((ex:any)=>`<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between"><div style="font-size:11px;font-weight:700">${esc(ex.position||"")} – ${esc(ex.company||"")}</div><div style="font-size:10px">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div></div><div style="font-size:10px;color:#333">${esc(ex.location||"")}</div><div style="font-size:10px;margin-top:2px;white-space:pre-line">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
        ${educations.length ? `<div style="margin-bottom:18px"><div style="font-size:12px;font-weight:800;text-transform:uppercase;border-bottom:1px solid #000;padding-bottom:4px;margin-bottom:10px">Education</div>${educations.map((e:any)=>`<div style="margin-bottom:8px"><div style="font-size:11px;font-weight:700">${esc(e.degree||"")} – ${esc(e.school||"")}</div><div style="font-size:10px">${esc(e.field||"")} | ${esc(e.startDate||"")} - ${esc(e.endDate||"")}</div></div>`).join("")}</div>` : ""}
        ${skills.length ? `<div style="margin-bottom:18px"><div style="font-size:12px;font-weight:800;text-transform:uppercase;border-bottom:1px solid #000;padding-bottom:4px;margin-bottom:10px">Skills</div><div style="font-size:10px">${skills.map((s:any)=>esc(typeof s==="string"?s:s.name)).join(", ")}</div></div>` : ""}
        ${projects.length ? `<div><div style="font-size:12px;font-weight:800;text-transform:uppercase;border-bottom:1px solid #000;padding-bottom:4px;margin-bottom:10px">Projects</div>${projects.map((p:any)=>`<div style="margin-bottom:8px"><div style="font-size:11px;font-weight:700">${esc(p.name||"")}</div><div style="font-size:10px">${esc(p.description||"")}</div></div>`).join("")}</div>` : ""}
      </div>
    `;
  } else {
    // Default modern / professional / minimalist / technical / academic – single or two col
    const isTwoColLayout = designConfig?.layout === "two_column" || ["modern","professional"].includes(slug);
    if (isTwoColLayout && slug !== "minimalist") {
      bodyInner = `
        <div class="a4">
          <div class="header">
            <div class="name">${fullName}</div>
            <div class="job">${jobTitle}</div>
            <div class="contact"><span>${email}</span>${phone?`<span>• ${phone}</span>`:""}${location?`<span>• ${location}</span>`:""}${linkedin?`<span>• ${esc(linkedin.replace(/^https?:\/\//,""))}</span>`:""}</div>
          </div>
          ${summary ? `<div class="section"><div class="section-title">Professional Summary</div><div class="desc">${summary}</div></div>` : ""}
          <div style="display:flex;gap:24px;margin:0 40px">
            <div style="flex:2">
              ${experiences.length ? `<div style="margin-top:20px"><div class="section-title">Experience</div>${experiences.map((ex:any)=>`<div class="exp"><div class="exp-h"><div class="pos">${esc(ex.position||"")}</div><div class="date">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div></div><div class="comp">${esc(ex.company||"")} • ${esc(ex.location||"")}</div><div class="desc">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
              ${educations.length ? `<div style="margin-top:20px"><div class="section-title">Education</div>${educations.map((e:any)=>`<div class="exp"><div class="exp-h"><div class="pos">${esc(e.degree||"")}</div><div class="date">${esc(e.startDate||"")} - ${esc(e.endDate||"")}</div></div><div class="comp">${esc(e.school||"")} ${esc(e.field?`• ${esc(e.field)}`:"")}</div></div>`).join("")}</div>` : ""}
            </div>
            <div style="flex:1">
              ${skills.length ? `<div style="margin-top:20px"><div class="section-title">Skills</div><div class="skills">${skills.map((s:any)=>`<span class="skill">${esc(typeof s==="string"?s:s.name)}</span>`).join("")}</div></div>` : ""}
              ${projects.length ? `<div style="margin-top:20px"><div class="section-title">Projects</div>${projects.map((p:any)=>`<div class="exp"><div class="pos">${esc(p.name||"")}</div><div class="desc">${esc(p.description||"")}</div></div>`).join("")}</div>` : ""}
            </div>
          </div>
        </div>
      `;
    } else {
      // Single column default – minimalist / technical / academic
      bodyInner = `
        <div class="a4">
          <div class="header" style="${slug==="minimalist"?"text-align:center":""}">
            <div class="name" style="${slug==="minimalist"?"letter-spacing:2px":""}">${fullName}</div>
            <div class="job">${jobTitle}</div>
            <div class="contact" style="${slug==="minimalist"?"justify-content:center":""}"><span>${email}</span>${phone?`<span>• ${phone}</span>`:""}${location?`<span>• ${location}</span>`:""}</div>
          </div>
          ${summary ? `<div class="section"><div class="section-title">${slug==="academic"?"Research Summary":"Professional Summary"}</div><div class="desc">${summary}</div></div>` : ""}
          ${experiences.length ? `<div class="section"><div class="section-title">Experience</div>${experiences.map((ex:any)=>`<div class="exp"><div class="exp-h"><div class="pos">${esc(ex.position||"")} – ${esc(ex.company||"")}</div><div class="date">${esc(ex.startDate||"")} - ${ex.current?"Present":esc(ex.endDate||"")}</div></div><div class="comp">${esc(ex.location||"")}</div><div class="desc">${esc(ex.description||"")}</div></div>`).join("")}</div>` : ""}
          ${educations.length ? `<div class="section"><div class="section-title">Education</div>${educations.map((e:any)=>`<div class="exp"><div class="pos">${esc(e.degree||"")} – ${esc(e.school||"")}</div><div class="date">${esc(e.startDate||"")} - ${esc(e.endDate||"")}</div><div class="comp">${esc(e.field||"")} ${esc(e.location||"")}</div></div>`).join("")}</div>` : ""}
          ${skills.length ? `<div class="section"><div class="section-title">Skills</div><div class="skills">${skills.map((s:any)=>`<span class="skill">${esc(typeof s==="string"?s:s.name)}</span>`).join("")}</div></div>` : ""}
          ${projects.length ? `<div class="section"><div class="section-title">Projects</div>${projects.map((p:any)=>`<div class="exp"><div class="pos">${esc(p.name||"")}</div><div class="desc">${esc(p.description||"")}</div></div>`).join("")}</div>` : ""}
        </div>
      `;
    }
  }

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${baseStyles}</style></head><body>${bodyInner}</body></html>`;
}
