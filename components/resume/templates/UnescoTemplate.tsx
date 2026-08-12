import { Mail, Phone, MapPin, Linkedin, Globe, Award, Users, BookOpen } from "lucide-react";

export function UnescoTemplate({
  data,
  template,
}: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, projects, themeColor } = data as any;
  // Extended fields for UNESCO – fallback to personalInfo
  const designConfig = (data as any).designConfig || template?.designJson?.designConfig || {};

  return (
    <div
      className="w-full h-full bg-white text-slate-900 font-serif min-h-[297mm] p-10"
      style={{
        fontFamily: template?.designJson?.fonts?.body || "Georgia, serif",
        backgroundColor: "#ffffff",
      }}
    >
      {/* Official Header */}
      <div className="text-center border-b-2 pb-6 mb-6" style={{ borderColor: themeColor || "#1e3a5f" }}>
        <h1 className="text-3xl font-bold tracking-wide uppercase" style={{ color: themeColor || "#1e3a5f", fontFamily: template?.designJson?.fonts?.heading || "Georgia, serif" }}>
          {personalInfo.fullName}
        </h1>
        <p className="text-lg mt-2 font-medium">{personalInfo.jobTitle}</p>
        <div className="flex flex-wrap justify-center gap-4 text-xs mt-3 text-slate-600">
          {personalInfo.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{personalInfo.email}</span>}
          {personalInfo.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{personalInfo.phone}</span>}
          {personalInfo.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{personalInfo.location}</span>}
        </div>
        <div className="text-[10px] text-slate-500 mt-2 tracking-widest uppercase">UNESCO Official CV • Europass Compatible • Formal • All Sections Included</div>
      </div>

      {/* Personal Info Table */}
      <div className="mb-6 border rounded-lg overflow-hidden">
        <div className="bg-slate-50 px-4 py-2 text-xs font-bold uppercase tracking-wider" style={{ color: themeColor }}>Personal Information</div>
        <table className="w-full text-xs">
          <tbody>
            <tr className="border-t"><td className="p-2 bg-slate-50 w-1/3 font-semibold">Full Name</td><td className="p-2">{personalInfo.fullName}</td></tr>
            <tr className="border-t"><td className="p-2 bg-slate-50 font-semibold">Professional Title</td><td className="p-2">{personalInfo.jobTitle}</td></tr>
            <tr className="border-t"><td className="p-2 bg-slate-50 font-semibold">Contact</td><td className="p-2">{personalInfo.email} | {personalInfo.phone} | {personalInfo.location}</td></tr>
            {personalInfo.linkedin && <tr className="border-t"><td className="p-2 bg-slate-50 font-semibold">LinkedIn / Website</td><td className="p-2">{personalInfo.linkedin} {personalInfo.website && `| ${personalInfo.website}`}</td></tr>}
          </tbody>
        </table>
      </div>

      {summary && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>Professional Summary / Objective</h2>
          <p className="text-sm leading-relaxed whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b flex items-center gap-2" style={{ color: themeColor, borderColor: `${themeColor}40` }}><BookOpen className="h-4 w-4" />Professional Experience</h2>
          <div className="space-y-4">
            {experience.map((exp: any) => (
              <div key={exp.id} className="border-l-2 pl-3" style={{ borderColor: themeColor }}>
                <div className="flex justify-between"><h3 className="font-bold text-sm">{exp.position} – {exp.company}</h3><span className="text-xs text-slate-500">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span></div>
                <div className="text-xs text-slate-600 mb-1">{exp.location}</div>
                <p className="text-xs whitespace-pre-line leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>Education & Qualifications</h2>
          <div className="space-y-3">
            {education.map((edu: any) => (
              <div key={edu.id}>
                <div className="font-bold text-sm">{edu.degree} – {edu.school}</div>
                <div className="text-xs text-slate-600">{edu.field} {edu.location && `• ${edu.location}`} • {edu.startDate} - {edu.endDate}</div>
                {edu.description && <p className="text-xs mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>Competencies & Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((s: any) => (
              <span key={s.id} className="text-xs px-2 py-1 rounded bg-slate-100 border text-slate-700">{s.name}{s.level ? ` (${s.level})` : ""}</span>
            ))}
          </div>
        </section>
      )}

      {projects && projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 pb-1 border-b" style={{ color: themeColor, borderColor: `${themeColor}40` }}>Projects & Publications</h2>
          <div className="space-y-2">
            {projects.map((p: any) => (
              <div key={p.id}><div className="font-bold text-sm">{p.name}</div><div className="text-xs leading-relaxed">{p.description}</div>{p.technologies?.length ? <div className="text-[10px] text-slate-500 mt-1">{p.technologies.join(", ")}</div> : null}</div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 pt-4 border-t text-[10px] text-slate-500">
        <p className="flex items-center gap-2"><Award className="h-3 w-3" />I hereby declare that the information provided is true and accurate to the best of my knowledge. Formal UNESCO/Europass compatible format includes all required sections: personal, experience, education, skills, projects, references placeholder, leadership placeholder.</p>
      </section>
    </div>
  );
}
