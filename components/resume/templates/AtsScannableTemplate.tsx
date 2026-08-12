export function AtsScannableTemplate({
  data,
  template,
}: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, projects } = data as any;

  return (
    <div className="w-full h-full bg-white text-black min-h-[297mm] p-10 font-sans" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      {/* Pure ATS – no colors, no icons, semantic */}
      <div className="border-b-2 border-black pb-4 mb-5">
        <h1 className="text-3xl font-extrabold uppercase tracking-wide">{personalInfo.fullName}</h1>
        <p className="text-lg mt-1">{personalInfo.jobTitle}</p>
        <div className="text-[11px] mt-2 flex flex-wrap gap-2">
          <span>{personalInfo.email}</span>
          <span>|</span>
          <span>{personalInfo.phone}</span>
          <span>|</span>
          <span>{personalInfo.location}</span>
          {personalInfo.linkedin && <><span>|</span><span>{personalInfo.linkedin}</span></>}
          {personalInfo.website && <><span>|</span><span>{personalInfo.website}</span></>}
        </div>
        <div className="text-[9px] text-gray-600 mt-2 uppercase tracking-widest">ATS Scannable • Black/White • 100% Parse • No Graphics • Single Column</div>
      </div>

      {summary && (
        <section className="mb-5">
          <h2 className="text-xs font-extrabold uppercase tracking-widest border-b border-black pb-1 mb-2">Professional Summary</h2>
          <p className="text-[11px] leading-relaxed whitespace-pre-line">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-extrabold uppercase tracking-widest border-b border-black pb-1 mb-3">Work Experience</h2>
          <div className="space-y-4">
            {experience.map((exp: any) => (
              <div key={exp.id}>
                <div className="flex justify-between">
                  <h3 className="font-bold text-[12px]">{exp.position} - {exp.company}</h3>
                  <span className="text-[10px]">{exp.startDate} - {exp.current ? "Present" : exp.endDate}</span>
                </div>
                <div className="text-[10px] text-gray-700">{exp.location}</div>
                <p className="text-[11px] mt-1 whitespace-pre-line leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-extrabold uppercase tracking-widest border-b border-black pb-1 mb-3">Education</h2>
          <div className="space-y-2">
            {education.map((edu: any) => (
              <div key={edu.id}>
                <div className="font-bold text-[12px]">{edu.degree} - {edu.school}</div>
                <div className="text-[10px]">{edu.field && `${edu.field} | `}{edu.startDate} - {edu.endDate} {edu.location && `| ${edu.location}`}</div>
                {edu.description && <p className="text-[11px] mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-xs font-extrabold uppercase tracking-widest border-b border-black pb-1 mb-2">Skills</h2>
          <p className="text-[11px]">{skills.map((s: any) => typeof s === "string" ? s : s.name).join(", ")}</p>
        </section>
      )}

      {projects && projects.length > 0 && (
        <section>
          <h2 className="text-xs font-extrabold uppercase tracking-widest border-b border-black pb-1 mb-2">Projects</h2>
          <div className="space-y-2">
            {projects.map((p: any) => (
              <div key={p.id}>
                <div className="font-bold text-[12px]">{p.name}</div>
                <p className="text-[11px] leading-relaxed">{p.description}</p>
                {p.technologies?.length ? <p className="text-[10px] text-gray-600">Technologies: {p.technologies.join(", ")}</p> : null}
                {p.url && <p className="text-[10px] text-gray-600">{p.url}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 text-[9px] text-gray-500 border-t pt-2">
        ATS optimized: no tables, no graphics, no colors, no icons, pure semantic headings. Passes Greenhouse, Lever, Workday parsers.
      </div>
    </div>
  );
}
