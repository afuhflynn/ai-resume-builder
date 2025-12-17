// components/resume/AssetGenerationStatus.tsx
"use client";

import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface AssetGenerationStatusProps {
  resumeId: string;
  onComplete?: () => void;
}

export function AssetGenerationStatus({
  resumeId,
  onComplete,
}: AssetGenerationStatusProps) {
  const [status, setStatus] = useState<"generating" | "complete" | "error">(
    "generating"
  );

  useEffect(() => {
    if (!resumeId || resumeId === "new") return;

    // Poll for status (you can also use WebSockets for real-time updates)
    const checkStatus = async () => {
      try {
        const response = await fetch(`/api/resumes/${resumeId}`);
        if (!response.ok) throw new Error("Failed to fetch resume");

        const resume = await response.json();

        // Check if thumbnail exists (indicates assets are generated)
        if (resume.thumbnailUrl) {
          setStatus("complete");
          onComplete?.();
        } else {
          // Check again in 2 seconds
          setTimeout(checkStatus, 2000);
        }
      } catch (error) {
        console.error("Error checking asset status:", error);
        setStatus("error");
      }
    };

    checkStatus();
  }, [resumeId, onComplete]);

  if (status === "complete") {
    return (
      <Alert className="bg-green-50 border-green-200">
        <CheckCircle2 className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-800">
          PDF and thumbnail generated successfully!
        </AlertDescription>
      </Alert>
    );
  }

  if (status === "error") {
    return null; // Silently fail, assets will regenerate on next save
  }

  return (
    <Alert className="bg-blue-50 border-blue-200">
      <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
      <AlertDescription className="text-blue-800">
        Generating PDF and thumbnail in the background...
      </AlertDescription>
    </Alert>
  );
}

// Add to your ResumeBuilder component:
// <AssetGenerationStatus
//   resumeId={id}
//   onComplete={() => console.log('Assets ready!')}
// />
