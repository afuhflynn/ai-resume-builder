import { create } from "zustand";
import { Resume } from "@prisma/client";
import { toast } from "sonner";

const defaultResumeData: ResumeData = {
  templateId: "modern",
  themeColor: "#334155",
  industry: null,
  regionalStandard: null,
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    jobTitle: "",
    x: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  leadership: [],
  references: [],
  portfolioLinks: [],
  designConfig: {
    glassEnabled: false,
    layout: "single_column",
    colorScheme: "color",
    fontFamily: "Inter",
    accentColor: "#334155",
  },
  title: "",
};

interface ResumeState {
  resumeData: ResumeData;
  isLoading: boolean;
  isSaving: boolean;
  isGeneratingAssets: boolean;

  // Actions
  updatePersonalInfo: (data: Partial<ResumeData["personalInfo"]>) => void;
  updateSummary: (summary: string) => void;
  addExperience: () => void;
  updateExperience: (
    id: string,
    data: Partial<ResumeData["experience"][0]>
  ) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (
    id: string,
    data: Partial<ResumeData["education"][0]>
  ) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, data: Partial<ResumeData["skills"][0]>) => void;
  removeSkill: (id: string) => void;
  addProject: () => void;
  updateProject: (id: string, data: Partial<ResumeData["projects"][0]>) => void;
  removeProject: (id: string) => void;
  addCertification: () => void;
  updateCertification: (id: string, data: Partial<ResumeData["certifications"][0]>) => void;
  removeCertification: (id: string) => void;
  addLeadership: () => void;
  updateLeadership: (id: string, data: Partial<ResumeData["leadership"][0]>) => void;
  removeLeadership: (id: string) => void;
  addReference: () => void;
  updateReference: (id: string, data: Partial<ResumeData["references"][0]>) => void;
  removeReference: (id: string) => void;
  addPortfolioLink: () => void;
  updatePortfolioLink: (id: string, data: Partial<ResumeData["portfolioLinks"][0]>) => void;
  removePortfolioLink: (id: string) => void;
  updateDesignConfig: (config: Partial<NonNullable<ResumeData["designConfig"]>>) => void;
  updateIndustry: (industry: string | null) => void;
  updateRegionalStandard: (standard: string | null) => void;
  updateTemplate: (templateId: ResumeData["templateId"]) => void;
  updateThemeColor: (color: string) => void;
  saveResume: (id: string, data: ResumeData) => Promise<Resume | null>;
  loadResume: (id: string) => Promise<void>;
  setResumeData: (data: ResumeData) => void;
  regenerateAssets: (id: string) => Promise<void>;
  downloadPDF: (id: string) => Promise<void>;
}

export const useResumeStore = create<ResumeState>((set, get) => ({
  resumeData: defaultResumeData,
  isLoading: false,
  isSaving: false,
  isGeneratingAssets: false,

  updatePersonalInfo: (data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        personalInfo: { ...state.resumeData.personalInfo, ...data },
      },
    })),

  updateSummary: (summary) =>
    set((state) => ({
      resumeData: { ...state.resumeData, summary },
    })),

  addExperience: () => {
    const newExp: WorkExperience = {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      location: "",
      description: "",
    };
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: [...state.resumeData.experience, newExp],
      },
    }));
  },

  updateExperience: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.map((exp) =>
          exp.id === id ? { ...exp, ...data } : exp
        ),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        experience: state.resumeData.experience.filter((exp) => exp.id !== id),
      },
    })),

  addEducation: () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      school: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      current: false,
      location: "",
      description: "",
    };
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: [...state.resumeData.education, newEdu],
      },
    }));
  },

  updateEducation: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.map((edu) =>
          edu.id === id ? { ...edu, ...data } : edu
        ),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        education: state.resumeData.education.filter((edu) => edu.id !== id),
      },
    })),

  addSkill: () => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name: "",
      level: "Intermediate",
    };
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: [...state.resumeData.skills, newSkill],
      },
    }));
  },

  updateSkill: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: state.resumeData.skills.map((skill) =>
          skill.id === id ? { ...skill, ...data } : skill
        ),
      },
    })),

  removeSkill: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        skills: state.resumeData.skills.filter((skill) => skill.id !== id),
      },
    })),

  addProject: () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: "",
      description: "",
      url: "",
      technologies: [],
    };
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: [...state.resumeData.projects, newProject],
      },
    }));
  },

  updateProject: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.map((proj) =>
          proj.id === id ? { ...proj, ...data } : proj
        ),
      },
    })),

  removeProject: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        projects: state.resumeData.projects.filter((proj) => proj.id !== id),
      },
    })),

  addCertification: () => {
    const newItem: Certification = {
      id: crypto.randomUUID(),
      name: "",
      issuer: "",
      date: "",
      url: "",
      description: "",
    };
    set((state) => ({
      resumeData: { ...state.resumeData, certifications: [...(state.resumeData.certifications || []), newItem] },
    }));
  },
  updateCertification: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        certifications: (state.resumeData.certifications || []).map((c) => (c.id === id ? { ...c, ...data } : c)),
      },
    })),
  removeCertification: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        certifications: (state.resumeData.certifications || []).filter((c) => c.id !== id),
      },
    })),

  addLeadership: () => {
    const newItem: Leadership = {
      id: crypto.randomUUID(),
      role: "",
      organization: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      location: "",
    };
    set((state) => ({
      resumeData: { ...state.resumeData, leadership: [...(state.resumeData.leadership || []), newItem] },
    }));
  },
  updateLeadership: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        leadership: (state.resumeData.leadership || []).map((l) => (l.id === id ? { ...l, ...data } : l)),
      },
    })),
  removeLeadership: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        leadership: (state.resumeData.leadership || []).filter((l) => l.id !== id),
      },
    })),

  addReference: () => {
    const newItem: Reference = {
      id: crypto.randomUUID(),
      name: "",
      title: "",
      company: "",
      email: "",
      phone: "",
      relationship: "",
    };
    set((state) => ({
      resumeData: { ...state.resumeData, references: [...(state.resumeData.references || []), newItem] },
    }));
  },
  updateReference: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        references: (state.resumeData.references || []).map((r) => (r.id === id ? { ...r, ...data } : r)),
      },
    })),
  removeReference: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        references: (state.resumeData.references || []).filter((r) => r.id !== id),
      },
    })),

  addPortfolioLink: () => {
    const newItem: PortfolioLink = {
      id: crypto.randomUUID(),
      label: "",
      url: "",
    };
    set((state) => ({
      resumeData: { ...state.resumeData, portfolioLinks: [...(state.resumeData.portfolioLinks || []), newItem] },
    }));
  },
  updatePortfolioLink: (id, data) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        portfolioLinks: (state.resumeData.portfolioLinks || []).map((p) => (p.id === id ? { ...p, ...data } : p)),
      },
    })),
  removePortfolioLink: (id) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        portfolioLinks: (state.resumeData.portfolioLinks || []).filter((p) => p.id !== id),
      },
    })),

  updateDesignConfig: (config) =>
    set((state) => ({
      resumeData: {
        ...state.resumeData,
        designConfig: { ...(state.resumeData.designConfig || {}), ...config } as any,
      },
    })),

  updateIndustry: (industry) =>
    set((state) => ({
      resumeData: { ...state.resumeData, industry },
    })),

  updateRegionalStandard: (regionalStandard) =>
    set((state) => ({
      resumeData: { ...state.resumeData, regionalStandard },
    })),

  updateTemplate: (templateId) =>
    set((state) => ({
      resumeData: { ...state.resumeData, templateId },
    })),

  updateThemeColor: (themeColor) =>
    set((state) => ({
      resumeData: { ...state.resumeData, themeColor, designConfig: { ...(state.resumeData.designConfig || {}), accentColor: themeColor } as any },
    })),

  setResumeData: (data) => set({ resumeData: data }),

  saveResume: async (id, data) => {
    set({ isSaving: true });
    try {
      const endpoint = id === "new" ? "/api/resumes" : `/api/resumes/${id}`;
      const method = id === "new" ? "POST" : "PUT";

      const calculateCompleteness = (data: ResumeData) => {
        let score = 0;
        if (data.personalInfo.fullName) score += 15;
        if (data.personalInfo.email) score += 5;
        if (data.summary) score += 10;
        if (data.experience.length > 0) score += 20;
        if (data.education.length > 0) score += 10;
        if (data.skills.length > 0) score += 10;
        if (data.projects.length > 0) score += 5;
        if ((data.certifications?.length || 0) > 0) score += 5;
        if ((data.leadership?.length || 0) > 0) score += 5;
        if ((data.references?.length || 0) > 0) score += 5;
        if ((data.portfolioLinks?.length || 0) > 0) score += 5;
        return Math.min(score, 100);
      };

      const payload = {
        title: data.personalInfo.fullName
          ? `${data.personalInfo.fullName}'s Resume`
          : data.title || "Untitled Resume",
        fullName: data.personalInfo.fullName,
        jobTitle: data.personalInfo.jobTitle,
        email: data.personalInfo.email,
        phone: data.personalInfo.phone,
        location: data.personalInfo.location,
        website: data.personalInfo.website,
        linkedin: data.personalInfo.linkedin,
        x: data.personalInfo.x,
        professionalSummary: data.summary,
        experiences: data.experience,
        skills: data.skills,
        projects: data.projects,
        educations: data.education,
        certifications: data.certifications || [],
        leadership: data.leadership || [],
        references: data.references || [],
        portfolioLinks: data.portfolioLinks || [],
        designConfig: data.designConfig || {},
        completeness: calculateCompleteness(data),
        templateId: data.templateId,
        colorTheme: data.themeColor,
        industry: data.industry,
        regionalStandard: data.regionalStandard,
      };

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save resume");
      }

      const savedResume: Resume = await response.json();

      toast.success("Resume saved successfully!", {
        description: "PDF and thumbnail are being generated in the background",
      });

      if (id === "new" && savedResume.id) {
        window.history.replaceState(
          null,
          "",
          `/resumes/${savedResume.id}/edit`
        );
      }

      return savedResume;
    } catch (error) {
      console.error("Save error:", error);
      toast.error("Failed to save resume", {
        description: error instanceof Error ? error.message : "Unknown error",
      });
      return null;
    } finally {
      set({ isSaving: false });
    }
  },

  loadResume: async (id) => {
    if (id === "new") {
      set({ resumeData: defaultResumeData });
      return;
    }

    set({ isLoading: true });
    try {
      const response = await fetch(`/api/resumes/${id}`);
      if (!response.ok) throw new Error("Failed to load resume");

      const data = await response.json();

      set({
        resumeData: {
          templateId: (data.templateId || "modern") as TemplateId,
          industry: data.industry || null,
          regionalStandard: data.regionalStandard || null,
          experience: (data.experiences as unknown as WorkExperience[]) || [],
          education: (data.educations as unknown as Education[]) || [],
          skills: (data.skills as unknown as Skill[]) || [],
          personalInfo: {
            fullName: data.fullName || "",
            email: data.email || "",
            phone: data.phone || "",
            location: data.location || "",
            website: data.website || "",
            linkedin: data.linkedin || "",
            x: data.x || "",
            github: "",
            jobTitle: data.jobTitle || "",
          },
          themeColor: data.colorTheme || "#334155",
          projects: (data.projects as unknown as Project[]) || [],
          certifications: (data.certifications as any) || [],
          leadership: (data.leadership as any) || [],
          references: (data.references as any) || [],
          portfolioLinks: (data.portfolioLinks as any) || [],
          designConfig: (data.designConfig as any) || { glassEnabled: false, layout: "single_column", colorScheme: "color" },
          summary: data.professionalSummary || "",
          title: data.title,
          template: data.template,
        },
      });

      toast.success("Resume loaded successfully");
    } catch (error) {
      console.error("Load error:", error);
      toast.error("Failed to load resume");
    } finally {
      set({ isLoading: false });
    }
  },

  regenerateAssets: async (id) => {
    if (id === "new") {
      toast.error("Please save your resume first");
      return;
    }

    set({ isGeneratingAssets: true });
    try {
      toast.loading("Regenerating PDF and thumbnail...", { id: "regenerate" });

      const response = await fetch(`/api/resumes/${id}/regenerate`, {
        method: "POST",
      });

      if (!response.ok) throw new Error("Failed to regenerate assets");

      await response.json();

      toast.success("Assets regenerated successfully!", {
        id: "regenerate",
        description: "Your PDF and thumbnail are ready",
      });
    } catch (error) {
      console.error("Error regenerating assets:", error);
      toast.error("Failed to regenerate assets", { id: "regenerate" });
    } finally {
      set({ isGeneratingAssets: false });
    }
  },

  downloadPDF: async (id) => {
    if (id === "new") {
      toast.error("Please save your resume first");
      return;
    }

    try {
      toast.loading("Preparing your PDF...", { id: "download" });

      const response = await fetch(`/api/resumes/${id}/download`);

      if (!response.ok) throw new Error("Failed to download PDF");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${get().resumeData.personalInfo.fullName || "resume"}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      toast.success("Resume downloaded successfully!", { id: "download" });
    } catch (error) {
      console.error("Error downloading PDF:", error);
      toast.error("Failed to download PDF", { id: "download" });
    }
  },
}));
