// app/api/resumes/[id]/regenerate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { FileUploadService } from "@/lib/file-upload-service";
import { generateResumePDFWYSIWYG, generateResumeThumbnailWYSIWYG } from "@/lib/resume-pdf-service";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { id } = await params;

    const resume = await prisma.resume.findUnique({
      where: { id },
      include: { template: true },
    });

    if (!resume) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    if (resume.userId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const fileUploadService = new FileUploadService();

    // Generate WYSIWYG PDF + thumbnail from same HTML (pixel-perfect)
    const pdfBuffer = await generateResumePDFWYSIWYG(resume);
    const pdfPath = await fileUploadService.savePDF(
      resume.userId,
      resume.id,
      pdfBuffer
    );

    // Generate thumbnail WYSIWYG – same source as PDF for consistency
    const thumbnailBuffer = await generateResumeThumbnailWYSIWYG(resume);
    const thumbnailPath = await fileUploadService.saveThumbnail(
      resume.userId,
      resume.id,
      thumbnailBuffer
    );

    // Update resume with thumbnail URL
    await prisma.resume.update({
      where: { id },
      data: { thumbnailUrl: thumbnailPath },
    });

    return NextResponse.json({
      success: true,
      pdfPath,
      thumbnailPath,
      message: "Resume assets regenerated successfully",
    });
  } catch (error) {
    console.error("Error regenerating assets:", error);
    return NextResponse.json(
      { error: "Failed to regenerate assets" },
      { status: 500 }
    );
  }
}
