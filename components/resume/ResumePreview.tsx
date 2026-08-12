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
import { UnescoTemplate } from "./templates/UnescoTemplate";
import { TimelineTemplate } from "./templates/TimelineTemplate";
import { InfographicTemplate } from "./templates/InfographicTemplate";
import { AtsScannableTemplate } from "./templates/AtsScannableTemplate";

// Memoized template components for better performance
const MemoizedModernTemplate = memo(ModernTemplate);
const MemoizedGlassTemplate = memo(GlassTemplate);
const MemoizedProfessionalTemplate = memo(ProfessionalTemplate);
const MemoizedCreativeTemplate = memo(CreativeTemplate);
const MemoizedMinimalistTemplate = memo(MinimalistTemplate);
const MemoizedExecutiveTemplate = memo(ExecutiveTemplate);
const MemoizedTechnicalTemplate = memo(TechnicalTemplate);
const MemoizedAcademicTemplate = memo(AcademicTemplate);
const MemoizedUnescoTemplate = memo(UnescoTemplate);
const MemoizedTimelineTemplate = memo(TimelineTemplate);
const MemoizedInfographicTemplate = memo(InfographicTemplate);
const MemoizedAtsTemplate = memo(AtsScannableTemplate);

const KNOWN_SLUGS = [
  "modern",
  "glass",
  "professional",
  "creative",
  "minimalist",
  "executive",
  "technical",
  "academic",
  "unesco",
  "timeline",
  "infographic",
  "ats-scannable",
  "ats",
] as const;

function resolveTemplateSlug(
  rawId: string | undefined,
  matchedName?: string,
  fallbackName?: string,
  designJson?: any,
): string {
  // Priority: designJson.slug exact, rawId exact slug, matchedName exact, substring fallback
  const slugFromDesign = (designJson?.slug || designJson?.designConfig?.format || "").toLowerCase();
  if ((KNOWN_SLUGS as readonly string[]).includes(slugFromDesign)) {
    return slugFromDesign === "ats" ? "ats-scannable" : slugFromDesign;
  }

  const rawLower = (rawId || "").toLowerCase().trim();
  if ((KNOWN_SLUGS as readonly string[]).includes(rawLower)) return rawLower === "ats" ? "ats-scannable" : rawLower;

  const name = (matchedName || fallbackName || "").toLowerCase();

  // Exact name match first
  for (const s of KNOWN_SLUGS) {
    if (name === s) return s === "ats" ? "ats-scannable" : s;
  }

  // Substring with word boundary priority – longer names first
  if (name.includes("ats-scannable") || name.includes("ats scannable") || (name.includes("ats") && name.includes("scannable"))) return "ats-scannable";
  if (name.includes("unesco")) return "unesco";
  if (name.includes("timeline")) return "timeline";
  if (name.includes("infographic")) return "infographic";
  if (name.includes("executive")) return "executive";
  if (name.includes("creative")) return "creative";
  if (name.includes("professional")) return "professional";
  if (name.includes("minimalist")) return "minimalist";
  if (name.includes("glass")) return "glass";
  if (name.includes("technical")) return "technical";
  if (name.includes("academic")) return "academic";
  if (name.includes("modern")) return "modern";

  return "modern";
}

export const ResumePreview = memo(function ResumePreview() {
  const { resumeData } = useResumeStore();
  const { data: templates } = useTemplates();

  const { slug, matchedTemplate } = useMemo(() => {
    const rawTemplateId = resumeData.templateId || "modern";
    // Try to find by ID first (DB cuid), then by name slug, then by designJson.slug
    let found = templates?.find((t: any) => t.id === rawTemplateId);
    if (!found) {
      found = templates?.find(
        (t: any) =>
          t.name.toLowerCase() === rawTemplateId.toLowerCase() ||
          t.name.toLowerCase().includes(rawTemplateId.toLowerCase()) ||
          (t.designJson as any)?.slug === rawTemplateId.toLowerCase(),
      );
    }
    const designJson = found?.designJson || (resumeData.template as any)?.designJson;
    const s = resolveTemplateSlug(
      rawTemplateId,
      found?.name,
      (resumeData.template as any)?.name,
      designJson,
    );
    return {
      slug: s,
      matchedTemplate: found || (resumeData.template as any) || null,
    };
  }, [resumeData.templateId, resumeData.template, templates]);

  const renderTemplate = () => {
    // Use matched template's designJson if available, otherwise fallback to resumeData.template or null
    const tmpl = matchedTemplate as any;
    // Glass toggle – if designConfig.glassEnabled true, we add glass-card class via prop in template wrapper
    // For now templates handle via their own logic; we pass designConfig via data
    switch (slug) {
      case "glass":
        return <MemoizedGlassTemplate data={resumeData} template={tmpl} />;
      case "professional":
        return <MemoizedProfessionalTemplate data={resumeData} template={tmpl} />;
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
      case "unesco":
        return <MemoizedUnescoTemplate data={resumeData} template={tmpl} />;
      case "timeline":
        return <MemoizedTimelineTemplate data={resumeData} template={tmpl} />;
      case "infographic":
        return <MemoizedInfographicTemplate data={resumeData} template={tmpl} />;
      case "ats-scannable":
      case "ats":
        return <MemoizedAtsTemplate data={resumeData} template={tmpl} />;
      case "modern":
      default:
        return <MemoizedModernTemplate data={resumeData} template={tmpl} />;
    }
  };

  return (
    <div className="w-full h-full bg-slate-100 dark:bg-slate-900 flex justify-center items-start pt-4 pb-4 overflow-auto">
      <div className="w-[210mm] min-h-[297mm] bg-white shadow-lg transition-all duration-300 ease-in-out resume-a4 overflow-hidden">
        {renderTemplate()}
      </div>
    </div>
  );
});
