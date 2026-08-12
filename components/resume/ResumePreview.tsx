"use client";

import { memo, useMemo } from "react";
import { useResumeStore } from "@/lib/store/resume-store";
import { useTemplates } from "@/hooks";
import { ModernTemplate } from "./templates/ModernTemplate";
import { GlassTemplate } from "./templates/GlassTemplate";
import { ProfessionalTemplate } from "./templates/ProfessionalTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { MinimalistTemplate } from "./templates/MinimalistTemplate";
import { ExecutiveTemplate } from "./templates/ExecutiveTemplate";
import { TechnicalTemplate } from "./templates/TechnicalTemplate";
import { AcademicTemplate } from "./templates/AcademicTemplate";

// Memoized template components for better performance
const MemoizedModernTemplate = memo(ModernTemplate);
const MemoizedGlassTemplate = memo(GlassTemplate);
const MemoizedProfessionalTemplate = memo(ProfessionalTemplate);
const MemoizedCreativeTemplate = memo(CreativeTemplate);
const MemoizedMinimalistTemplate = memo(MinimalistTemplate);
const MemoizedExecutiveTemplate = memo(ExecutiveTemplate);
const MemoizedTechnicalTemplate = memo(TechnicalTemplate);
const MemoizedAcademicTemplate = memo(AcademicTemplate);

function resolveTemplateSlug(
  rawId: string | undefined,
  matchedName?: string,
  fallbackName?: string,
): string {
  const name = (matchedName || fallbackName || rawId || "modern").toLowerCase();
  if (name.includes("executive")) return "executive";
  if (name.includes("creative")) return "creative";
  if (name.includes("professional")) return "professional";
  if (name.includes("minimalist")) return "minimalist";
  if (name.includes("glass")) return "glass";
  if (name.includes("technical")) return "technical";
  if (name.includes("academic")) return "academic";
  if (name.includes("modern")) return "modern";
  // If rawId itself is a slug (e.g., "modern", "glass") return it directly
  const knownSlugs = [
    "modern",
    "glass",
    "professional",
    "creative",
    "minimalist",
    "executive",
    "technical",
    "academic",
  ];
  if (knownSlugs.includes(name)) return name;
  // Check if rawId is a slug itself
  const rawLower = (rawId || "").toLowerCase();
  if (knownSlugs.includes(rawLower)) return rawLower;
  return "modern";
}

export const ResumePreview = memo(function ResumePreview() {
  const { resumeData } = useResumeStore();
  const { data: templates } = useTemplates();

  const { slug, matchedTemplate } = useMemo(() => {
    const rawTemplateId = resumeData.templateId || "modern";
    // Try to find by ID first (DB cuid), then by name slug
    let found = templates?.find((t: any) => t.id === rawTemplateId);
    if (!found) {
      // Try find by name containing rawId or by slug
      found = templates?.find(
        (t: any) =>
          t.name.toLowerCase() === rawTemplateId.toLowerCase() ||
          t.name.toLowerCase().includes(rawTemplateId.toLowerCase()),
      );
    }
    const s = resolveTemplateSlug(
      rawTemplateId,
      found?.name,
      (resumeData.template as any)?.name,
    );
    return {
      slug: s,
      matchedTemplate: found || (resumeData.template as any) || null,
    };
  }, [resumeData.templateId, resumeData.template, templates]);

  const renderTemplate = () => {
    // Use matched template's designJson if available, otherwise fallback to resumeData.template or null
    const tmpl = matchedTemplate as any;

    switch (slug) {
      case "glass":
        return <MemoizedGlassTemplate data={resumeData} template={tmpl} />;
      case "professional":
        return (
          <MemoizedProfessionalTemplate data={resumeData} template={tmpl} />
        );
      case "creative":
        return <MemoizedCreativeTemplate data={resumeData} template={tmpl} />;
      case "minimalist":
        return <MemoizedMinimalistTemplate data={resumeData} template={tmpl} />;
      case "executive":
        return <MemoizedExecutiveTemplate data={resumeData} template={tmpl} />;
      case "technical":
        return <MemoizedTechnicalTemplate data={resumeData} template={tmpl} />;
      case "academic":
        return <MemoizedAcademicTemplate data={resumeData} template={tmpl} />;
      case "modern":
      default:
        return <MemoizedModernTemplate data={resumeData} template={tmpl} />;
    }
  };

  return (
    <div className="w-full h-full bg-slate-100 flex justify-center items-start pt-4 pb-4 overflow-auto">
      <div className="w-[260mm] min-h-[297mm] bg-white shadow-lg transition-all duration-300 ease-in-out">
        {renderTemplate()}
      </div>
    </div>
  );
});
