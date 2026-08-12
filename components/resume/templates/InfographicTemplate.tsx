import { Mail, Phone, MapPin, BarChart3, Lightbulb, Star } from "lucide-react";

export function InfographicTemplate({
  data,
  template,
}: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, projects, themeColor } = data as any;
  const levelMap: Record<string, number> = { Beginner: 30, Intermediate: 60, Advanced: 85, Expert: 100 };

  return (
    <div className="w-full h-full bg-white text-slate-900 min-h-[297mm]">
      {/* Bold Header */}
      <div className="px-10 py-8 text-white flex justify-between items-center" style={{ background: `linear-gradient(135deg, ${themeColor || "#7c3aed"} 0%, ${themeColor || "#7c3aed"}dd 100%)` }}>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{personalInfo.fullName}</h1>
          <p className="text-white/90 mt-1 font-medium">{personalInfo.jobTitle}</p>
          <div className="flex flex-wrap gap-3 text-xs mt-3 text-white/80">
            {personalInfo.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{personalInfo.email}</span>}
            {personalInfo.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{personalInfo.phone}</span>}
            {personalInfo.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{personalInfo.location}</span>}
          </div>
        </div>
        <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-3xl font-bold border border-white/30">
          {personalInfo.fullName?.charAt(0)?.toUpperCase() || "A"}
        </div>
      </div>

      <div className="px-10 py-6">
        {summary && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: themeColor }}><Lightbulb className="h-4 w-4" />About</h2>
            <p className="text-sm leading-relaxed bg-gradient-to-br from-slate-50 to-white p-4 rounded-xl border">{summary}</p>
          </section>
        )}

        {/* Infographic Skills */}
        {skills.length > 0 && (
          <section className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2" style={{ color: themeColor }}><BarChart3 className="h-4 w-4" />Skills • Infographic</h2>
            <div className="grid grid-cols-2 gap-4">
              {skills.map((s: any) => {
                const name = typeof s === "string" ? s : s.name;
                const level = typeof s === "string" ? "Intermediate" : s.level || "Intermediate";
                const pct = levelMap[level] || 60;
                return (
                  <div key={s.id} className="bg-slate-50 rounded-lg p-3 border">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-semibold">{name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white border flex items-center gap-1"><Star className="h-3 w-3" />{level}</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: themeColor }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: themeColor }}>Experience</h2>
            <div className="grid gap-4">
              {experience.map((exp: any) => (
                <div key={exp.id} className="border rounded-xl p-4 hover:shadow-sm transition-shadow">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-sm">{exp.position} @ {exp.company}</h3>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-full border">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{exp.location}</div>
                  <p className="text-xs mt-2 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-6">
          {education.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: themeColor }}>Education</h2>
              <div className="space-y-2">
                {education.map((edu: any) => (
                  <div key={edu.id} className="bg-slate-50 p-3 rounded-lg border">
                    <div className="font-bold text-sm">{edu.school}</div>
                    <div className="text-xs text-slate-600">{edu.degree} {edu.field ? `in ${edu.field}` : ""}</div>
                    <div className="text-xs text-slate-500">{edu.startDate} - {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects && projects.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: themeColor }}>Projects</h2>
              <div className="space-y-2">
                {projects.map((p: any) => (
                  <div key={p.id} className="bg-slate-50 p-3 rounded-lg border">
                    <div className="font-bold text-sm">{p.name}</div>
                    <div className="text-xs text-slate-600 mt-1 leading-relaxed">{p.description}</div>
                    {p.technologies?.length ? <div className="flex flex-wrap gap-1 mt-2">{p.technologies.slice(0,3).map((t: string) => <span key={t} className="text-[10px] bg-white border px-1.5 py-0.5 rounded">{t}</span>)}</div> : null}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
