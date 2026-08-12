import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateResume } from "@/lib/ai";
import { deductCredits } from "@/lib/credits";
import { headers } from "next/headers";
import { PostHog } from "posthog-node"; // Assuming posthog-node is installed

// Initialize PostHog client for server-side
const posthogClient = new PostHog(
  process.env.NEXT_PUBLIC_POSTHOG_KEY || "dummy-posthog-key",
  {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
  }
);

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const requestBody = await req.json();
  const { jobTitle, experience, title } = requestBody;
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      console.error("GOOGLE_GENERATIVE_AI_API_KEY not configured");
      return NextResponse.json(
        { error: "AI service not configured. Missing API key." },
        { status: 500 }
      );
    }

    if (!jobTitle || !experience || !title) {
      return NextResponse.json(
        { error: "Missing job title, experience, or resume title" },
        { status: 400 }
      );
    }

    // Deduct credits - free tier now has 5 credits via FREE_TIER_CREDITS
    const creditResult = await deductCredits(
      session.user.id,
      "GENERATE_RESUME",
      { jobTitle, experience: experience.substring(0, 100) }
    );

    if (!creditResult.success) {
      return NextResponse.json(
        { error: creditResult.error, remaining: creditResult.remainingCredits },
        { status: 402 }
      );
    }

    // Pass jobTitle and experience to generateResume (now uses gemini-2.0-flash)
    const resumeContent = await generateResume({ jobTitle, experience });

    // Create a new resume in the database with the AI-generated content - resilient, no non-null assertions
    const newResume = await prisma.resume.create({
      data: {
        userId: session.user.id,
        title: title,
        jobTitle: jobTitle,
        colorTheme: "#0f172a",
        industry: null,
        regionalStandard: null,
        email: session.user.email,
        fullName: resumeContent.personalInfo.fullName || session.user.name || "",
        profile: session.user.image,
        phone: resumeContent.personalInfo.phone || "",
        location: resumeContent.personalInfo.location || "",
        website: resumeContent.personalInfo.website || "",
        linkedin: resumeContent.personalInfo.linkedin || "",
        professionalSummary: resumeContent.summary || "",
        completeness: resumeContent.completeness || 0,
        experiences: resumeContent.experience || [],
        educations: resumeContent.education || [],
        skills: resumeContent.skills || [],
        projects: resumeContent.projects || [],
      },
    });

    // Generate thumbnail/PDF async so UI doesn't get empty src (fire-and-forget)
    (async () => {
      try {
        const { FileUploadService } = await import("@/lib/file-upload-service");
        const { generateResumeThumbnail } = await import("@/lib/thumbnail-generator");
        const { generateResumePDF } = await import("@/lib/resume-pdf-generator");
        const fullResume = await prisma.resume.findUnique({
          where: { id: newResume.id },
          include: { template: true },
        });
        if (!fullResume) return;
        const fileService = new FileUploadService();
        try {
          const thumbBuf = await generateResumeThumbnail(fullResume);
          const thumbPath = await fileService.saveThumbnail(fullResume.userId, fullResume.id, thumbBuf);
          await prisma.resume.update({ where: { id: fullResume.id }, data: { thumbnailUrl: thumbPath } });
        } catch (thumbErr) {
          console.error("Thumbnail gen failed for AI resume", thumbErr);
          try {
            await prisma.resume.update({ where: { id: newResume.id }, data: { thumbnailUrl: "/place-holder.png" } });
          } catch {}
        }
        try {
          const pdfBuf = await generateResumePDF(fullResume);
          await fileService.savePDF(fullResume.userId, fullResume.id, pdfBuf);
        } catch (pdfErr) {
          console.error("PDF gen failed for AI resume", pdfErr);
        }
      } catch (e) {
        console.error("Failed to kick off asset generation", e);
      }
    })();

    // Track successful resume generation
    posthogClient.capture({
      distinctId: session.user.id,
      event: "ai_resume_generated",
      properties: {
        resumeId: newResume.id,
        jobTitle,
        title,
        creditsUsed: 50, // Assuming 50 credits per generation based on tasks.md
        // creditsRemaining: creditResult.remainingCredits,
      },
    });

    return NextResponse.json({
      id: newResume.id,
      resumeId: newResume.id,
      resume: newResume,
      creditsRemaining: creditResult.remainingCredits,
    });
  } catch (error) {
    console.error("AI Resume Generation API error:", error);
    // Track internal server error
    if (session?.user?.id) {
      posthogClient.capture({
        distinctId: session.user.id,
        event: "ai_resume_generate_internal_error",
        properties: {
          errorMessage: (error as Error).message,
          jobTitle: requestBody?.jobTitle, // Use the already parsed requestBody
          title: requestBody?.title,
          errorStack: (error as Error).stack,
        },
      });
    } else {
      posthogClient.capture({
        distinctId: "anonymous", // Fallback for unauthenticated errors
        event: "ai_resume_generate_internal_error",
        properties: {
          errorMessage: (error as Error).message,
          errorStack: (error as Error).stack,
        },
      });
    }

    return NextResponse.json(
      { error: "Internal server error during AI resume generation" },
      { status: 500 }
    );
  }
}
