// app/api/resumes/[id]/preview/route.ts
// Optional: Route to get PDF as preview (display in browser instead of download)
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { generateResumePDFWYSIWYG } from "@/lib/resume-pdf-service";

export async function GET(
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

    // Verify ownership or check if public
    if (resume.userId !== session.user.id && !resume.isPublic) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Generate WYSIWYG PDF (same HTML as web preview)
    const pdfBuffer = await generateResumePDFWYSIWYG(resume);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline", // Display in browser
        "Cache-Control": "private, max-age=3600",
        "Content-Length": String(pdfBuffer.length),
      },
    });
  } catch (error) {
    console.error("Error previewing resume:", error);
    return NextResponse.json(
      { error: "Failed to preview resume" },
      { status: 500 }
    );
  }
}
