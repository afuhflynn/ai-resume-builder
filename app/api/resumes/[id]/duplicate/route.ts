import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { trackServerEvent } from "@/lib/analytics-server";

/**
 * POST /api/resumes/[id]/duplicate
 * Duplicates resume preserving all sections including leadership, references, etc.
 * Resets viewCount, creates new id, title "Copy of ..."
 */

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;

    const existing = await prisma.resume.findUnique({
      where: { id },
    });

    if (!existing) return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const duplicated = await prisma.resume.create({
      data: {
        userId: session.user.id,
        title: `Copy of ${existing.title}`,
        templateId: existing.templateId,
        colorTheme: existing.colorTheme,
        industry: existing.industry,
        regionalStandard: existing.regionalStandard,
        fullName: existing.fullName,
        jobTitle: existing.jobTitle,
        email: existing.email,
        phone: existing.phone,
        location: existing.location,
        website: existing.website,
        linkedin: existing.linkedin,
        x: existing.x,
        professionalSummary: existing.professionalSummary,
        experiences: existing.experiences as any,
        skills: existing.skills as any,
        projects: existing.projects as any,
        educations: existing.educations as any,
        certifications: (existing as any).certifications || [],
        leadership: (existing as any).leadership || [],
        references: (existing as any).references || [],
        portfolioLinks: (existing as any).portfolioLinks || [],
        designConfig: (existing as any).designConfig || {},
        format: (existing as any).format || existing.templateId || "modern",
        isPublic: false,
        viewCount: 0,
        completeness: existing.completeness,
        profile: existing.profile,
      },
      include: { template: true },
    });

    trackServerEvent(session.user.id, "resume_duplicated", {
      resumeId: duplicated.id,
      sourceResumeId: id,
      templateId: duplicated.templateId,
    });

    // Async generate assets
    const { FileUploadService } = await import("@/lib/file-upload-service");
    const { generateResumePDFWYSIWYG, generateResumeThumbnailWYSIWYG } = await import("@/lib/resume-pdf-service");
    const service = new FileUploadService();

    // Fire-and-forget
    (async () => {
      try {
        const pdfBuf = await generateResumePDFWYSIWYG(duplicated as any);
        await service.savePDF(duplicated.userId, duplicated.id, pdfBuf);
        const thumbBuf = await generateResumeThumbnailWYSIWYG(duplicated as any);
        const thumbPath = await service.saveThumbnail(duplicated.userId, duplicated.id, thumbBuf);
        await prisma.resume.update({ where: { id: duplicated.id }, data: { thumbnailUrl: thumbPath } });
      } catch (e) {
        console.warn("Duplicate asset generation failed:", e);
      }
    })();

    return NextResponse.json(duplicated);
  } catch (e) {
    console.error("Duplicate error:", e);
    return NextResponse.json({ error: "Failed to duplicate" }, { status: 500 });
  }
}
