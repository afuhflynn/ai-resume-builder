import { Mail, Phone, MapPin, Linkedin, Globe, FolderGit2 } from "lucide-react";

export function ModernTemplate({
  data,
  template,
}: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, projects, themeColor } =
    data as any;
  const designConfig = (data as any).designConfig || template?.designJson?.designConfig || {};
  const glass = designConfig.glassEnabled;

  return (
    <div
      className="w-full h-full min-h-[297mm] bg-white text-slate-900 font-sans p-8 md:p-10"
      style={{
        fontFamily: template?.designJson?.fonts?.body || "Inter, sans-serif",
        backgroundColor: template?.designJson?.colors?.background || "#ffffff",
      }}
    >
      {/* Header */}
      <div className={`${glass ? "glass-card p-6 rounded-xl mb-6" : "mb-6"}`}>
        <h1
          className="text-4xl font-bold mb-2 tracking-tight uppercase"
          style={{
            color: themeColor || "#334155",
            fontFamily: template?.designJson?.fonts?.heading || "Inter",
          }}
        >
          {personalInfo.fullName}
        </h1>
        <p className="text-xl font-medium mb-4 text-slate-700">{personalInfo.jobTitle}</p>

        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
          {personalInfo.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              <a href={`tel:${personalInfo.phone}`} className="hover:underline">{personalInfo.phone}</a>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1.5">
              <Linkedin className="h-3.5 w-3.5" />
              <a href={personalInfo.linkedin.startsWith("http") ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener" className="hover:underline">
                LinkedIn
              </a>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <a href={personalInfo.website} target="_blank" rel="noopener" className="hover:underline break-all">{personalInfo.website.replace(/^https?:\/\//, "")}</a>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className={`${glass ? "glass-card" : "bg-slate-50 border"} p-4 rounded-xl mb-6`}>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2" style={{ color: themeColor }}>Professional Summary</h2>
          <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">{summary}</p>
        </div>
      )}

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 flex flex-col gap-6">
          {experience.length > 0 && (
            <section className={glass ? "glass-card p-4 rounded-xl" : ""}>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}>Work Experience</h2>
              <div className="flex flex-col gap-5">
                {experience.map((exp: any) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-[15px] text-slate-800">{exp.position}</h3>
                      <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-600 mb-1">{exp.company}{exp.location ? ` • ${exp.location}` : ""}</div>
                    <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section className={glass ? "glass-card p-4 rounded-xl" : ""}>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: themeColor }}>Education</h2>
              <div className="flex flex-col gap-3">
                {education.map((edu: any) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-sm text-slate-800">{edu.school}</h3>
                      <span className="text-xs text-slate-600">{edu.startDate} - {edu.endDate}</span>
                    </div>
                    <div className="text-xs text-slate-700">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects && projects.length > 0 && (
            <section className={glass ? "glass-card p-4 rounded-xl" : ""}>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: themeColor }}><FolderGit2 className="h-4 w-4" />Projects</h2>
              <div className="flex flex-col gap-3">
                {projects.map((p: any) => (
                  <div key={p.id}>
                    <h3 className="font-bold text-sm">{p.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{p.description}</p>
                    {p.technologies?.length ? <div className="flex flex-wrap gap-1 mt-2">{p.technologies.map((t: string) => <span key={t} className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded border">{t}</span>)}</div> : null}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="col-span-4 flex flex-col gap-6">
          {skills.length > 0 && (
            <section className={glass ? "glass-card p-4 rounded-xl" : ""}>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: themeColor }}>Skills</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill: any) => (
                  <span key={skill.id} className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border">{skill.name}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
