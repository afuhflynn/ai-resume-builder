"use client";

import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useEffect, useState } from "react";
import { toast } from "sonner";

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
}

const FALLBACK_TEMPLATES: Template[] = [
  { id: "modern", name: "Modern", description: "Clean contemporary design", thumbnail: "/place-holder.png", isPremium: false },
  { id: "professional", name: "Professional", description: "Traditional ATS-friendly", thumbnail: "/place-holder.png", isPremium: false },
  { id: "executive", name: "Executive", description: "Sophisticated C-level design", thumbnail: "/place-holder.png", isPremium: true },
  { id: "creative", name: "Creative", description: "Bold vibrant for creatives", thumbnail: "/place-holder.png", isPremium: true },
  { id: "minimalist", name: "Minimalist", description: "Ultra-clean typography", thumbnail: "/place-holder.png", isPremium: false },
  { id: "glass", name: "Glass", description: "Sleek glassmorphism", thumbnail: "/place-holder.png", isPremium: true },
  { id: "technical", name: "Technical", description: "Structured for engineers", thumbnail: "/place-holder.png", isPremium: false },
  { id: "academic", name: "Academic", description: "Scholarly for researchers", thumbnail: "/place-holder.png", isPremium: true },
];

function TemplateThumbnail({ src, alt, name }: { src: string | null; alt: string; name?: string }) {
  const [imgSrc, setImgSrc] = useState(src || "/place-holder.png");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(src || "/place-holder.png");
    setFailed(false);
  }, [src]);

  if (failed || !imgSrc || imgSrc.includes("/templates/")) {
    // For /templates/* that don't exist in public, show a styled fallback instead of broken image
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-2 group-hover:scale-110 duration-500 transition-all">
        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-sm font-bold text-primary mb-1">
          {alt.charAt(0).toUpperCase()}
        </div>
        <span className="text-[10px] font-semibold text-slate-600 text-center leading-tight">{alt}</span>
        <div className="mt-2 w-12 h-1 bg-primary/20 rounded-full" />
        <div className="mt-1 space-y-1 w-full px-2">
          <div className="h-1 bg-slate-300 rounded-full w-full" />
          <div className="h-1 bg-slate-300 rounded-full w-3/4" />
          <div className="h-1 bg-slate-300 rounded-full w-1/2" />
        </div>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className="object-cover w-full h-full group-hover:scale-110 duration-500 transition-all"
      onError={() => {
        setFailed(true);
        setImgSrc("/place-holder.png");
      }}
    />
  );
}

export function TemplateSelector({
  selectedTemplate,
  onSelect,
  className,
}: TemplateSelectorProps) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await fetch("/api/templates");
      if (!response.ok) throw new Error("Failed to fetch templates");
      const data = await response.json();
      if (data && data.length > 0) {
        setTemplates(data);
      } else {
        // Use fallback if DB empty (not seeded)
        setTemplates(FALLBACK_TEMPLATES);
      }
    } catch (error) {
      console.error(error);
      // Fallback to static templates on error
      setTemplates(FALLBACK_TEMPLATES);
      toast.error("Using offline templates - DB not seeded");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full overflow-hidden py-4">
        <h3 className="text-sm font-medium mb-3">Choose Template</h3>
        <div className="flex justify-center items-center h-40">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full overflow-hidden py-4 ", className)}>
      <h3 className="text-sm font-medium mb-3">Choose Template</h3>
      <ScrollArea className="w-full whitespace-nowrap rounded-md border overflow-auto max-w-full">
        <div className="flex w-full overflow-hidden space-x-4 p-4">
          {templates.map((template) => {
            const isSelected =
              selectedTemplate === template.id ||
              selectedTemplate?.toLowerCase() === template.name.toLowerCase();
            return (
              <div key={template.id} className="relative group">
                <button
                  onClick={() => onSelect(template.id)}
                  className={cn(
                    "relative overflow-hidden rounded-lg border-2 transition-all hover:border-primary w-[120px] h-40 group",
                    isSelected
                      ? "border-primary ring-2 ring-primary ring-offset-2"
                      : "border-transparent"
                  )}
                >
                  <TemplateThumbnail src={template.thumbnail} alt={template.name} name={template.name} />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-bold">Select</span>
                  </div>
                  {template.isPremium && (
                    <div className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      PRO
                    </div>
                  )}
                </button>
                <div className="text-center mt-2 text-xs font-medium">
                  {template.name}
                </div>
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1 shadow-md z-10">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
