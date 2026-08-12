import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

export function TechnicalTemplate({
  data,
  template,
}: {
  data: ResumeData;
  template: ResumeTemplate | null;
}) {
  const { personalInfo, summary, experience, education, skills, themeColor } =
    data;

  return (
    <div
      className="w-full h-full min-h-[297mm] bg-white text-slate-900 font-sans p-8 md:p-12"
      style={{
        fontFamily: template?.designJson?.fonts?.body || "Roboto",
        backgroundColor: template?.designJson?.colors?.background || "#ffffff",
      }}
    >
      {/* Header */}
      <div className="border-b-2 pb-6 mb-8" style={{ borderColor: themeColor || "#059669" }}>
        <h1
          className="text-3xl font-bold mb-2 tracking-tight"
          style={{
            color: themeColor || "#059669",
            fontFamily: template?.designJson?.fonts?.heading || "Roboto",
          }}
        >
          {personalInfo.fullName}
        </h1>
        <p className="text-lg font-medium text-slate-600 mb-4 font-mono">
          {personalInfo.jobTitle}
        </p>

        <div className="flex flex-wrap gap-4 text-sm font-mono text-slate-600">
          {personalInfo.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:underline"
              >
                {personalInfo.email}
              </a>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              <a href={`tel:${personalInfo.phone}`} className="hover:underline">
                {personalInfo.phone}
              </a>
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
              <a href={personalInfo.linkedin} className="hover:underline">
                LinkedIn
              </a>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <a href={personalInfo.website} className="hover:underline">
                Website
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-8">
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-3 font-mono border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Summary
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">{summary}</p>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-8">
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-3 font-mono border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="text-xs font-mono px-2 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-4 font-mono border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Experience
          </h2>
          <div className="flex flex-col gap-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-base text-slate-800">
                    {exp.position}
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-600 mb-2 font-mono">
                  {exp.company} | {exp.location}
                </div>
                <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section>
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-4 font-mono border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Education
          </h2>
          <div className="flex flex-col gap-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800">{edu.school}</h3>
                  <span className="text-xs font-mono text-slate-500">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <div className="text-sm text-slate-700">
                  {edu.degree} in {edu.field}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
