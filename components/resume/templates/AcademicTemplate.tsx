import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";
import { ResumeData, ResumeTemplate } from "@/types";

export function AcademicTemplate({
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
      className="w-full h-full min-h-[297mm] bg-white text-slate-900 font-serif p-8 md:p-12"
      style={{
        fontFamily: template?.designJson.fonts.body || "Lora",
        backgroundColor: template?.designJson.colors.background || "#ffffff",
      }}
    >
      {/* Header */}
      <div
        className="text-center mb-8 border-b-2 pb-6"
        style={{ borderColor: themeColor }}
      >
        <h1
          className="text-3xl font-bold mb-2 tracking-tight"
          style={{
            color: themeColor,
            fontFamily: template?.designJson.fonts.heading || "Merriweather",
          }}
        >
          {personalInfo.fullName}
        </h1>
        <p className="text-lg italic text-slate-700 mb-4">
          {personalInfo.jobTitle}
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600">
          {personalInfo.email && (
            <div className="flex items-center gap-1.5">
              <span className="font-bold">Email:</span>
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
              <span className="font-bold">Phone:</span>
              <a href={`tel:${personalInfo.phone}`} className="hover:underline">
                {personalInfo.phone}
              </a>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1.5">
              <span className="font-bold">Location:</span>
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1.5">
              <span className="font-bold">Web:</span>
              <a href={personalInfo.website} className="hover:underline">
                {personalInfo.website}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-8">
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-3 border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Research Summary
          </h2>
          <p className="text-sm leading-relaxed text-slate-800 text-justify">
            {summary}
          </p>
        </div>
      )}

      {/* Education - Often comes first in Academic CVs */}
      {education.length > 0 && (
        <section className="mb-8">
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-4 border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Education
          </h2>
          <div className="flex flex-col gap-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-slate-800">{edu.school}</h3>
                  <span className="text-sm text-slate-600 italic">
                    {edu.startDate} - {edu.endDate}
                  </span>
                </div>
                <div className="text-sm text-slate-800 font-semibold">
                  {edu.degree} in {edu.field}
                </div>
                <div className="text-sm text-slate-600">{edu.location}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-4 border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Professional Experience
          </h2>
          <div className="flex flex-col gap-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-base text-slate-800">
                    {exp.position}
                  </h3>
                  <span className="text-sm text-slate-600 italic">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-700 mb-2 italic">
                  {exp.company}, {exp.location}
                </div>
                <p className="text-sm text-slate-800 whitespace-pre-line leading-relaxed text-justify">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2
            className="text-lg font-bold uppercase tracking-wider mb-3 border-b pb-1"
            style={{ color: themeColor, borderColor: `${themeColor}40` }}
          >
            Skills & Expertise
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span className="text-sm text-slate-800">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
