"use client";

import { useState, useEffect, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Save,
  Download,
  Share2,
  Eye,
  LayoutTemplate,
  Loader2,
  Upload,
  EyeClosed,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { ResumeEditor } from "@/components/resume/ResumeEditor";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { TemplateSelector } from "@/components/resume/templates/TemplateSelector";
import { ColorPicker } from "@/components/resume/templates/ColorPicker";
import { CoverLetterChat } from "@/components/resume/CoverLetterChat";
import { ATSOptimizer } from "@/components/resume/ATSOptimizer";
import { VersionHistory } from "@/components/resume/VersionHistory";
import { useIsMobile } from "@/hooks/use-mobile";
import { useQueryStates } from "nuqs";
import { searchParamsSchema } from "@/nuqs";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { calculateCompleteness } from "@/lib/resume-completeness";
import { trackResumeAction } from "@/lib/analytics";
import { useResumeStore } from "@/lib/store/resume-store";
import { useResume, useUpdateResume, useTemplates } from "@/hooks";
import { useQueryClient } from "@tanstack/react-query";

export function ResumeBuilder({ id }: { id: string }) {
  const queryClient = useQueryClient();

  // Fetch resume data using TanStack Query
  const { data: fetchedResume, isLoading: isFetchingResume } = useResume(id);

  // Fetch templates (cached for 24 hours)
  const { data: templates } = useTemplates();

  // Update mutation with optimistic updates
  const updateResumeMutation = useUpdateResume(id);

  const {
    resumeData,
    updateTemplate,
    updateThemeColor,
    setResumeData,
    downloadPDF,
    regenerateAssets,
    isGeneratingAssets,
    isSaving,
  } = useResumeStore();

  const isMobile = useIsMobile();
  const [params, setParams] = useQueryStates(searchParamsSchema);
  const { build_tab, build_active_tab, build_ai_tab } = params;

  const contentRef = useRef<HTMLDivElement>(null);
  const reactToPrintFn = useReactToPrint({
    contentRef: contentRef,
    documentTitle: resumeData.personalInfo.fullName || "Resume",
    onAfterPrint: () => toast.success("Resume downloaded successfully"),
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isImporting, setIsImporting] = useState(false);

  // Load resume data into Zustand store when fetched
  useEffect(() => {
    if (fetchedResume && !isFetchingResume) {
      setResumeData({
        templateId: (fetchedResume.templateId || "modern") as TemplateId,
        industry: fetchedResume.industry || null,
        regionalStandard: fetchedResume.regionalStandard || null,
        experience:
          (fetchedResume.experiences as unknown as WorkExperience[]) || [],
        education: (fetchedResume.educations as unknown as Education[]) || [],
        skills: (fetchedResume.skills as unknown as Skill[]) || [],
        personalInfo: {
          fullName: fetchedResume.fullName || "",
          email: fetchedResume.email || "",
          phone: fetchedResume.phone || "",
          location: fetchedResume.location || "",
          website: fetchedResume.website || "",
          linkedin: fetchedResume.linkedin || "",
          x: fetchedResume.x || "",
          github: "",
          jobTitle: fetchedResume.jobTitle || "",
        },
        themeColor: fetchedResume.colorTheme || "#334155",
        projects: (fetchedResume.projects as unknown as Project[]) || [],
        summary: fetchedResume.professionalSummary || "",
        title: fetchedResume.title || "",
        template: (fetchedResume as any).template || undefined,
        certifications: (fetchedResume as any).certifications || [],
        leadership: (fetchedResume as any).leadership || [],
        references: (fetchedResume as any).references || [],
        portfolioLinks: (fetchedResume as any).portfolioLinks || [],
      });
    }
  }, [fetchedResume, isFetchingResume, setResumeData]);

  const handleDownloadPDF = async () => {
    await downloadPDF(id);
  };

  const handleSave = async () => {
    if (id === "new") {
      toast.error("Please create a resume first");
      return;
    }

    const payload = {
      title: resumeData.personalInfo.fullName
        ? `${resumeData.personalInfo.fullName}'s Resume`
        : resumeData.title || "Untitled Resume",
      fullName: resumeData.personalInfo.fullName,
      jobTitle: resumeData.personalInfo.jobTitle,
      email: resumeData.personalInfo.email,
      phone: resumeData.personalInfo.phone,
      location: resumeData.personalInfo.location,
      website: resumeData.personalInfo.website,
      linkedin: resumeData.personalInfo.linkedin,
      x: resumeData.personalInfo.x,
      professionalSummary: resumeData.summary,
      experiences: resumeData.experience,
      skills: resumeData.skills,
      projects: resumeData.projects,
      educations: resumeData.education,
      completeness: calculateCompleteness(resumeData),
      templateId: resumeData.templateId,
      colorTheme: resumeData.themeColor,
      industry: resumeData.industry,
      regionalStandard: resumeData.regionalStandard,
      certifications: resumeData.certifications || [],
      leadership: resumeData.leadership || [],
      references: resumeData.references || [],
      portfolioLinks: resumeData.portfolioLinks || [],
    };

    updateResumeMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Resume saved successfully!");
        trackResumeAction({
          name: "resume_saved",
          props: {
            resumeId: id,
            templateId: resumeData.templateId,
            completeness: calculateCompleteness(resumeData),
          },
        });
      },
      onError: (error) => {
        toast.error("Failed to save resume", {
          description: error.message,
        });
      },
    });
  };

  // Fast template switching with optimistic update
  const handleTemplateChange = (templateId: string) => {
    // Update local state immediately
    updateTemplate(templateId as TemplateId);

    trackResumeAction({
      name: "template_selected",
      props: { templateId, resumeId: id },
    });

    // Optimistically update cache
    queryClient.setQueryData(["resume", id], (old: any) => ({
      ...old,
      templateId,
    }));

    // Save to backend
    updateResumeMutation.mutate(
      { templateId },
      {
        onError: () => {
          // Rollback handled by mutation
          toast.error("Failed to update template");
        },
      },
    );
  };

  // Fast theme color change with optimistic update
  const handleThemeColorChange = (color: string) => {
    // Update local state immediately
    updateThemeColor(color);

    // Optimistically update cache
    queryClient.setQueryData(["resume", id], (old: any) => ({
      ...old,
      colorTheme: color,
    }));

    // Save to backend
    updateResumeMutation.mutate(
      { colorTheme: color },
      {
        onError: () => {
          toast.error("Failed to update theme color");
        },
      },
    );
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/resumes/import", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to import resume");

      const data = await res.json();
      setResumeData(data);
      toast.success("Resume imported successfully");
    } catch (error) {
      toast.error("Failed to import resume");
    } finally {
      setIsImporting(false);
    }
  };

  if (isFetchingResume) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Link href="/resumes">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-semibold">
                {resumeData.personalInfo.fullName || "Untitled Resume"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {isSaving || updateResumeMutation.isPending
                  ? "Saving..."
                  : updateResumeMutation.isSuccess
                    ? "Saved"
                    : "Ready to save"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf"
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleImportClick}
              disabled={isImporting}
            >
              {isImporting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Upload className="h-4 w-4 mr-2" />
              )}
              Import
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => regenerateAssets(id)}
              disabled={isGeneratingAssets}
            >
              {isGeneratingAssets ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Regenerate
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSave()}
              disabled={isSaving || updateResumeMutation.isPending}
            >
              {isSaving || updateResumeMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save
            </Button>
            <Button size="sm" onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="grid h-full lg:grid-cols-2 gap-0">
          {/* Editor Panel */}
          <div
            className={cn(
              "border-r h-full flex flex-col overflow-auto pb-40",
              isMobile && build_tab === "preview" && "hidden",
            )}
          >
            <Tabs
              value={build_active_tab || "editor"}
              onValueChange={(value) => setParams({ build_active_tab: value })}
              className="h-full flex flex-col"
            >
              <div className="border-b px-4">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="editor">Editor</TabsTrigger>
                  <TabsTrigger value="template">Template</TabsTrigger>
                  <TabsTrigger value="ai">AI Tools</TabsTrigger>
                </TabsList>
              </div>

              <ScrollArea className="flex-1">
                <TabsContent value="editor" className="mt-0 p-4">
                  <ResumeEditor />
                </TabsContent>

                <TabsContent value="template" className="mt-0 p-4 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">
                      Choose Template
                    </h3>
                    <TemplateSelector
                      selectedTemplate={resumeData.templateId}
                      onSelect={handleTemplateChange}
                    />
                  </div>
                  <Separator />
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Theme Color</h3>
                    <ColorPicker
                      selectedColor={resumeData.themeColor}
                      onSelect={handleThemeColorChange}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="ai" className="mt-0 p-4">
                  <Tabs
                    value={build_ai_tab || "optimizer"}
                    onValueChange={(value) =>
                      setParams({ build_ai_tab: value })
                    }
                  >
                    <TabsList className="w-full">
                      <TabsTrigger value="optimizer" className="flex-1">
                        ATS Optimizer
                      </TabsTrigger>
                      <TabsTrigger value="cover-letter" className="flex-1">
                        Cover Letter
                      </TabsTrigger>
                      <TabsTrigger value="version-history" className="flex-1">
                        Version History
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="optimizer" className="mt-4">
                      <ATSOptimizer />
                    </TabsContent>

                    <TabsContent value="cover-letter" className="mt-4">
                      <CoverLetterChat />
                    </TabsContent>

                    <TabsContent value="version-history" className="mt-4">
                      <VersionHistory
                        resumeId={id}
                        onRestore={() => queryClient.invalidateQueries({ queryKey: ["resume", id] })}
                      />
                    </TabsContent>
                  </Tabs>
                </TabsContent>
              </ScrollArea>
            </Tabs>
          </div>

          {/* Preview Panel */}
          <div
            className={cn(
              "bg-slate-100 h-full overflow-auto",
              isMobile && build_tab !== "preview" && "hidden",
            )}
          >
            <div className="h-full flex flex-col overflow-auto">
              <ResumePreview />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Toggle */}
      {isMobile && (
        <div className="fixed bottom-4 right-4 z-50">
          <Button
            size="lg"
            onClick={() =>
              setParams({
                build_tab: build_tab === "preview" ? "editor" : "preview",
              })
            }
            className="rounded-full shadow-lg"
          >
            {build_tab === "preview" ? (
              <>
                <LayoutTemplate className="h-5 w-5 mr-2" />
                Editor
              </>
            ) : (
              <>
                <Eye className="h-5 w-5 mr-2" />
                Preview
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
