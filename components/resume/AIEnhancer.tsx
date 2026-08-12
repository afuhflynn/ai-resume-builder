"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AIEnhancerProps {
  text: string;
  onEnhance: (newText: string) => void;
  type?: "summary" | "experience" | "skills";
}

export function AIEnhancer({
  text,
  onEnhance,
  type = "experience",
}: AIEnhancerProps) {
  const [isLoading, setIsLoading] = useState(false);

  const [customPrompt, setCustomPrompt] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const handleEnhance = async (
    tone: "professional" | "casual" | "technical" | "custom"
  ) => {
    if (!text || text.length < 10) {
      toast.error("Please enter some text first (at least 10 characters)");
      return;
    }

    if (tone === "custom" && !customPrompt.trim()) {
      toast.error("Please enter custom prompt");
      return;
    }

    setIsLoading(true);
    try {
      // Correct endpoint per tasks.md: /api/ai/improve 10 credits, body {section, tone}
      const payload: any = {
        section: customPrompt ? `${text}\n\nCustom instruction: ${customPrompt}` : text,
        tone: tone === "custom" ? "professional" : tone,
      };

      const response = await fetch("/api/ai/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to enhance text");
      }

      // Backend returns {result} or {improved} or analysis – handle both
      const result = data.result || data.improved || data.text || data.analysis || "";
      if (!result) throw new Error("No result from AI");

      onEnhance(result);
      toast.success(`Enhanced with ${tone} tone – 10 credits`);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="w-full mt-2 gap-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Sparkles className="h-3 w-3 text-purple-500" />
            )}
            {isLoading ? "Enhancing..." : "Enhance with AI (10 credits)"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuItem onClick={() => handleEnhance("professional")}>
            Professional Tone – corporate, ATS
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleEnhance("technical")}>
            Technical Tone – engineers, metrics
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleEnhance("casual")}>
            Casual/Creative Tone – bold vibrant
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setShowCustom(!showCustom)}>Custom Prompt…</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {showCustom && (
        <div className="border rounded-lg p-3 space-y-2 bg-slate-50">
          <label className="text-xs font-medium">Custom prompt – skill recommendations, bullet points, summaries</label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="E.g. 'Add metrics, action verbs, tailor for senior product designer at Linear, include Figma, React, design systems keywords, 3 bullet points with numbers'"
            className="w-full min-h-[70px] p-2 border rounded text-xs"
          />
          <div className="flex gap-2">
            <Button size="sm" className="flex-1" onClick={() => handleEnhance("custom" as any)} disabled={isLoading}>
              Enhance with custom prompt
            </Button>
            <Button size="sm" variant="outline" onClick={() => setShowCustom(false)}>
              Cancel
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground">Examples: Skill recommendations per industry, ATS keyword injection, bullet point generator, summary rewriter</p>
        </div>
      )}
    </div>
  );
}
