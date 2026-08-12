"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, AlertCircle, Lightbulb, Target, Wrench, Sparkles } from "lucide-react";

import { toast } from "sonner";
import { useResumeStore } from "@/lib/store/resume-store";

interface ATSAnalysis {
  score: number;
  missing_words: string[];
  formatting_issues: { id?: string; name: string; reason: string }[];
  specific_improvements: string[];
  // legacy fallback
  keywords?: string[];
  issues?: string[];
  suggestions?: string[];
}

export function ATSOptimizer() {
  const { resumeData } = useResumeStore();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ATSAnalysis | null>(null);
  const [jobDescription, setJobDescription] = useState("");

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      // Convert resume data to text – real-world vs JSON dump – build human readable
      const resumeText = `
        Name: ${resumeData.personalInfo.fullName}
        Title: ${resumeData.personalInfo.jobTitle}
        Email: ${resumeData.personalInfo.email}
        Summary: ${resumeData.summary}
        Experience: ${resumeData.experience.map((e) => `${e.position} at ${e.company} (${e.startDate}-${e.current ? "Present" : e.endDate}) ${e.description}`).join("\n")}
        Education: ${resumeData.education.map((edu) => `${edu.degree} ${edu.school} ${edu.field} ${edu.startDate}-${edu.endDate}`).join("\n")}
        Skills: ${resumeData.skills.map((s) => `${s.name} (${s.level})`).join(", ")}
        Projects: ${resumeData.projects.map((p) => `${p.name}: ${p.description} ${p.technologies.join(", ")}`).join("\n")}
        Certifications: ${(resumeData as any).certifications?.map((c: any) => `${c.name} ${c.issuer}`).join(", ") || ""}
        ${jobDescription ? `Target Job Description: ${jobDescription}` : ""}
      `;

      const response = await fetch("/api/ai/ats-optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to analyze resume");
      }

      const data = await response.json();
      const structured: ATSAnalysis = data.analysis;

      // Handle both new structured and old fallback
      setAnalysis({
        score: structured.score ?? 0,
        missing_words: structured.missing_words || structured.keywords || [],
        formatting_issues: structured.formatting_issues || (structured.issues || []).map((name: string) => ({ name, reason: "Needs improvement" })),
        specific_improvements: structured.specific_improvements || structured.suggestions || [],
      });

      toast.success(`ATS analysis complete – Score ${structured.score}/100`);
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Failed to analyze resume");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-600";
    if (score >= 60) return "bg-yellow-600";
    return "bg-red-600";
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          ATS Optimization – Structured Real-World
        </h3>
        <p className="text-sm text-muted-foreground">
          Real structured output from optimizeForATSSchema: score, missing_words, formatting_issues with name/reason, specific_improvements. Paste target job description for tailored keyword analysis.
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Target Job Description (optional – for tailored missing keywords)</label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description here for missing_words analysis tailored to role – e.g. Senior Product Designer at Linear – Figma, React, Design Systems..."
          className="w-full min-h-[80px] p-3 border rounded-lg text-sm resize-y"
        />
        <p className="text-[11px] text-muted-foreground">If empty, AI will analyze general ATS compatibility. If provided, missing_words will be specific to job.</p>
      </div>

      <Button onClick={handleAnalyze} disabled={isAnalyzing} className="w-full">
        {isAnalyzing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Analyze Resume (25 credits)
          </>
        )}
      </Button>

      {analysis && (
        <div className="space-y-4">
          {/* ATS Score */}
          <Card className="border-2" style={{ borderColor: getScoreColor(analysis.score).includes("green") ? "#22c55e" : getScoreColor(analysis.score).includes("yellow") ? "#eab308" : "#ef4444" }}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  ATS Score – Real Structured Output
                </span>
                <span className={`text-3xl font-bold ${getScoreColor(analysis.score)}`}>{analysis.score}/100</span>
              </CardTitle>
              <CardDescription>Based on optimizeForATSSchema: score, missing_words, formatting_issues, specific_improvements</CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={analysis.score} className="h-3" />
              <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
                <div className="bg-slate-50 p-2 rounded border">
                  <div className="font-semibold">Keywords Missing</div>
                  <div className="text-lg font-bold">{analysis.missing_words?.length || 0}</div>
                </div>
                <div className="bg-slate-50 p-2 rounded border">
                  <div className="font-semibold">Formatting Issues</div>
                  <div className="text-lg font-bold">{analysis.formatting_issues?.length || 0}</div>
                </div>
                <div className="bg-slate-50 p-2 rounded border">
                  <div className="font-semibold">Improvements</div>
                  <div className="text-lg font-bold">{analysis.specific_improvements?.length || 0}</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                {analysis.score >= 80 && "Excellent! Highly ATS-friendly – passes Greenhouse, Lever, Workday parsers."}
                {analysis.score >= 60 && analysis.score < 80 && "Good, but needs keyword and formatting tweaks for 100% ATS."}
                {analysis.score < 60 && "Needs improvement – add action verbs, metrics, keywords, fix formatting."}
              </p>
            </CardContent>
          </Card>

          {/* Missing Keywords – structured */}
          {analysis.missing_words && analysis.missing_words.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-600" />
                  Missing Keywords – Add these for ATS
                </CardTitle>
                <CardDescription>From AI structured output missing_words – tailor to job description you entered</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {analysis.missing_words.map((keyword, idx) => (
                    <Badge key={idx} variant="secondary" className="hover:bg-yellow-100 cursor-pointer" onClick={() => navigator.clipboard.writeText(keyword)}>
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Formatting Issues */}
          {analysis.formatting_issues && analysis.formatting_issues.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-orange-600" />
                  Formatting Issues – Structured
                </CardTitle>
                <CardDescription>Each issue has name + reason from AI</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {analysis.formatting_issues.map((issue, idx) => (
                    <li key={idx} className="text-sm border rounded-lg p-3 bg-orange-50/50">
                      <div className="font-semibold flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-600" />
                        {issue.name}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">{issue.reason}</div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Specific Improvements */}
          {analysis.specific_improvements && analysis.specific_improvements.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-green-600" />
                  Specific Improvements – Actionable
                </CardTitle>
                <CardDescription>Tailored cover letter generation and ATS keyword suggestions</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {analysis.specific_improvements.map((suggestion, idx) => (
                    <li key={idx} className="text-sm flex items-start gap-2 border rounded-lg p-2.5 bg-green-50/50">
                      <span className="text-green-600 mt-0.5">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
