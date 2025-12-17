"use client";

import { memo } from "react";
import { useResumeStore } from "@/lib/store/resume-store";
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

export const ResumePreview = memo(function ResumePreview() {
  const { resumeData } = useResumeStore();

  // Determine which template to render based on templateId
  const renderTemplate = () => {
    const templateId = (resumeData.templateId || "modern").toLowerCase();

    switch (templateId) {
      case "glass":
        return <MemoizedGlassTemplate data={resumeData} template={null} />;
      case "professional":
        return (
          <MemoizedProfessionalTemplate data={resumeData} template={null} />
        );
      case "creative":
        return <MemoizedCreativeTemplate data={resumeData} template={null} />;
      case "minimalist":
        return <MemoizedMinimalistTemplate data={resumeData} template={null} />;
      case "executive":
        return <MemoizedExecutiveTemplate data={resumeData} template={null} />;
      case "technical":
        return <MemoizedTechnicalTemplate data={resumeData} template={null} />;
      case "academic":
        return <MemoizedAcademicTemplate data={resumeData} template={null} />;
      case "modern":
      default:
        return <MemoizedModernTemplate data={resumeData} template={null} />;
    }
  };

  return (
    <div className="w-full h-full bg-slate-100 flex justify-center items-start pt-4 pb-4 overflow-auto">
      <div className="w-[210mm] min-h-[297mm] bg-white shadow-lg transition-all duration-300 ease-in-out">
        {renderTemplate()}
      </div>
    </div>
  );
});
