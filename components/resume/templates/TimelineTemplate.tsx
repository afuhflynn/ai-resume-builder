import { Mail, Phone, MapPin, Clock, Award } from "lucide-react";

export function TimelineTemplate({
  data,
  template,
}: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, projects, themeColor } = data as any;

  return (
    <div className="w-full h-full bg-white text-slate-900 min-h-[297mm]">
      {/* Header */}
      <div className="px-10 py-8 border-b-2" style={{ borderColor: themeColor || "#2563eb" }}>
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: themeColor }}>{personalInfo.fullName}</h1>
        <p className="text-lg text-slate-600 mt-1">{personalInfo.jobTitle}</p>
        <div className="flex flex-wrap gap-3 text-xs mt-3 text-slate-500">
          {personalInfo.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" />{personalInfo.email}</span>}
          {personalInfo.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{personalInfo.phone}</span>}
          {personalInfo.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{personalInfo.location}</span>}
        </div>
      </div>

      <div className="px-10 py-6">
        {summary && (
          <section className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: themeColor }}><Award className="h-4 w-4" />Summary</h2>
            <p className="text-sm leading-relaxed bg-slate-50 p-4 rounded-lg border">{summary}</p>
          </section>
        )}

        {/* Timeline Experience */}
        {experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-5 flex items-center gap-2" style={{ color: themeColor }}><Clock className="h-4 w-4" />Experience Timeline</h2>
            <div className="relative border-l-2 ml-2 space-y-8" style={{ borderColor: `${themeColor}40` }}>
              {experience.map((exp: any, idx: number) => (
                <div key={exp.id} className="relative pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-white shadow-sm flex items-center justify-center" style={{ borderColor: themeColor, backgroundColor: idx === 0 ? themeColor : "white" }}>
                    {idx === 0 && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-base">{exp.position}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-slate-100 border text-slate-600">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <div className="text-sm font-medium text-slate-600">{exp.company} • {exp.location}</div>
                  <p className="text-sm mt-2 whitespace-pre-line leading-relaxed text-slate-700">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-8">
          {education.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: themeColor }}>Education</h2>
              <div className="space-y-3">
                {education.map((edu: any) => (
                  <div key={edu.id} className="border-l-2 pl-3" style={{ borderColor: `${themeColor}40` }}>
                    <div className="font-bold text-sm">{edu.school}</div>
                    <div className="text-xs text-slate-600">{edu.degree}{edu.field ? ` in ${edu.field}` : ""}</div>
                    <div className="text-xs text-slate-500">{edu.startDate} - {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: themeColor }}>Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s: any) => (
                  <span key={s.id} className="text-xs px-2.5 py-1 rounded-full border bg-slate-50">{s.name}</span>
                ))}
              </div>
            </section>
          )}
        </div>

        {projects && projects.length > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: themeColor }}>Projects</h2>
            <div className="space-y-3">
              {projects.map((p: any) => (
                <div key={p.id} className="border rounded-lg p-3">
                  <div className="font-bold text-sm">{p.name}</div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">{p.description}</div>
                  {p.technologies?.length ? <div className="flex flex-wrap gap-1 mt-2">{p.technologies.map((t: string) => <span key={t} className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded">{t}</span>)}</div> : null}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
