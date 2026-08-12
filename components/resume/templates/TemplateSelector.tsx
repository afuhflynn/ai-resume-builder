"use client";

import { Check, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import Image from "next/image";
import { useTemplates } from "@/hooks";

interface TemplateSelectorProps {
  selectedTemplate: string | null | undefined;
  onSelect: (templateId: string) => void;
  className?: string;
}

interface Template {
  id: string;
  name: string;
  description: string | null;
  thumbnail: string | null;
  isPremium: boolean;
  designJson?: any;
}

// Real-world aware fallbacks – now with distinct descriptions & essence
// All free initially (Q7), thumbnails point to real assets in public/templates/ when available
const FALLBACK_TEMPLATES: Template[] = [
  { id: "modern", name: "Modern", description: "Clean contemporary – tech/startup, ATS-friendly, projects", thumbnail: "/templates/modern.png", isPremium: false },
  { id: "professional", name: "Professional", description: "Traditional – corporate/finance, serif, ATS 100%", thumbnail: "/templates/professional.png", isPremium: false },
  { id: "executive", name: "Executive", description: "Sophisticated – C-level, tinted sidebar, achievement metrics", thumbnail: "/templates/executive.png", isPremium: false },
  { id: "creative", name: "Creative", description: "Bold vibrant – design/media, portfolio links, color sidebar", thumbnail: "/templates/creative.png", isPremium: false },
  { id: "minimalist", name: "Minimalist", description: "Ultra-clean – entry-level, whitespace, 1-page", thumbnail: "/templates/minimalist.png", isPremium: false },
  { id: "glass", name: "Glass", description: "Sleek glassmorphism – toggleable glass cards", thumbnail: "/templates/glass.png", isPremium: false },
  { id: "technical", name: "Technical", description: "Structured – engineers, mono font, GitHub stack", thumbnail: "/templates/technical.png", isPremium: false },
  { id: "academic", name: "Academic", description: "Scholarly – researchers, education first, justified", thumbnail: "/templates/academic.png", isPremium: false },
  { id: "unesco", name: "UNESCO", description: "Official – NGOs/EU, extended fields, formal", thumbnail: "/templates/unesco.png", isPremium: false },
  { id: "timeline", name: "Timeline", description: "Narrative – vertical timeline rail, story flow", thumbnail: "/templates/timeline.png", isPremium: false },
  { id: "infographic", name: "Infographic", description: "Visual – skill bars/circles, icons, portfolio", thumbnail: "/templates/infographic.png", isPremium: false },
  { id: "ats-scannable", name: "ATS Scannable", description: "Gatekeeper – black-white, no graphics, ATS 100% parse", thumbnail: "/templates/ats-scannable.png", isPremium: false },
];

function TemplateThumbnail({ src, alt }: { src: string | null; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || "/place-holder.png");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src || "/place-holder.png");
    setFailed(false);
  }, [src]);

  const isRealAsset = imgSrc && !imgSrc.includes("place-holder.png") && !failed;

  if (failed || !imgSrc) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex flex-col items-center justify-center p-3 group-hover:scale-[1.02] duration-300 transition-transform">
        <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-sm font-bold text-primary mb-1">
          {alt.charAt(0).toUpperCase()}
        </div>
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 text-center leading-tight">{alt}</span>
        <div className="mt-2 w-10 h-1 bg-primary/30 rounded-full" />
        <div className="mt-2 space-y-1 w-full px-3">
          <div className="h-1 bg-slate-300 dark:bg-slate-600 rounded-full w-full" />
          <div className="h-1 bg-slate-300 dark:bg-slate-600 rounded-full w-3/4" />
          <div className="h-1 bg-slate-300 dark:bg-slate-600 rounded-full w-1/2" />
        </div>
      </div>
    );
  }

  // Use next/image for real assets, with placeholder blur fallback
  return (
    <div className="relative w-full h-full">
      <Image
        src={imgSrc}
        alt={alt}
        fill
        sizes="120px"
        className="object-cover object-top group-hover:scale-105 duration-500 transition-transform"
        unoptimized={imgSrc.endsWith(".svg")}
        onError={() => {
          setFailed(true);
          setImgSrc("/place-holder.png");
        }}
      />
      {!isRealAsset && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100/50 to-transparent pointer-events-none" />
      )}
    </div>
  );
}

export function TemplateSelector({
  selectedTemplate,
  onSelect,
  className,
}: TemplateSelectorProps) {
  // Use TanStack hook for caching & avoid dual fetch – per plan
  const { data: apiTemplates, isLoading, error } = useTemplates();

  // Merge API + fallback – ensure 12 templates always visible even if DB empty
  const templates: Template[] = (() => {
    const api = (apiTemplates as Template[] | undefined) || [];
    if (api.length === 0) return FALLBACK_TEMPLATES;
    // Merge: keep API ids/thumbnails but ensure fallback descriptions & all 12 present
    const apiIds = new Set(api.map((t) => t.id));
    const missing = FALLBACK_TEMPLATES.filter((f) => !apiIds.has(f.id) && !api.some((a) => a.name.toLowerCase() === f.name.toLowerCase()));
    // Map API to include fallback thumbnail if still placeholder and real asset exists
    const enrichedApi = api.map((t) => {
      const fallback = FALLBACK_TEMPLATES.find((f) => f.name.toLowerCase() === t.name.toLowerCase() || f.id === t.id);
      const thumb = t.thumbnail && t.thumbnail !== "/place-holder.png" ? t.thumbnail : fallback?.thumbnail || "/place-holder.png";
      return { ...t, thumbnail: thumb, isPremium: false };
    });
    return [...enrichedApi, ...missing];
  })();

  useEffect(() => {
    if (error) {
      console.warn("Templates API failed, using fallbacks:", error);
      toast.error("Using offline templates – DB may not be seeded");
    }
  }, [error]);

  if (isLoading) {
    return (
      <div className="w-full overflow-hidden py-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium">Choose Template</h3>
          <span className="text-[11px] text-muted-foreground flex items-center gap-1"><Sparkles className="h-3 w-3" />12 real-world templates</span>
        </div>
        <div className="flex justify-center items-center h-40">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full overflow-hidden py-4", className)}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium">Choose Template</h3>
        <span className="text-[11px] text-muted-foreground flex items-center gap-1"><Sparkles className="h-3 w-3" />{templates.length} templates • all free</span>
      </div>
      <ScrollArea className="w-full whitespace-nowrap rounded-md border bg-card">
        <div className="flex w-max space-x-3 p-3">
          {templates.map((template) => {
            const isSelected =
              selectedTemplate === template.id ||
              selectedTemplate?.toLowerCase() === template.name.toLowerCase() ||
              (template.designJson as any)?.slug === selectedTemplate;
            return (
              <div key={template.id} className="relative group flex flex-col items-center">
                <button
                  onClick={() => onSelect(template.id)}
                  className={cn(
                    "relative overflow-hidden rounded-lg border-2 transition-all hover:border-primary w-[128px] h-[170px] group bg-white dark:bg-slate-900 shadow-sm",
                    isSelected
                      ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background"
                      : "border-border hover:shadow-md"
                  )}
                  title={template.description || template.name}
                >
                  <TemplateThumbnail src={template.thumbnail} alt={template.name} />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-bold">Select</span>
                  </div>
                </button>
                <div className="text-center mt-2 w-[128px]">
                  <div className="text-xs font-medium truncate">{template.name}</div>
                  <div className="text-[10px] text-muted-foreground line-clamp-2 leading-tight mt-0.5">{template.description}</div>
                </div>
                {isSelected && (
                  <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-1 shadow-md z-10">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <p className="text-[11px] text-muted-foreground mt-2">
        Real-world ready: each template optimized for ATS, industry, region. Glassmorphism toggle in Design tab. No photo upload.
      </p>
    </div>
  );
}
