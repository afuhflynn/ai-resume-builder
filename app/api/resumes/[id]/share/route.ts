import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

/**
 * POST /api/resumes/[id]/share – toggle isPublic
 * Body: { isPublic: boolean }
 * GET – returns sharing info { isPublic, viewCount, shareUrl }
 */

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();
    const { isPublic } = body;

    if (typeof isPublic !== "boolean") {
      return NextResponse.json({ error: "isPublic must be boolean" }, { status: 400 });
    }

    const existing = await prisma.resume.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const updated = await prisma.resume.update({
      where: { id },
      data: { isPublic },
    });

    const shareUrl = `/share/${id}`;

    return NextResponse.json({
      id: updated.id,
      isPublic: updated.isPublic,
      viewCount: (updated as any).viewCount || 0,
      shareUrl,
      message: isPublic ? "Resume is now public with QR" : "Resume is now private",
    });
  } catch (e) {
    console.error("Share toggle error:", e);
    return NextResponse.json({ error: "Failed to toggle sharing" }, { status: 500 });
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const resume = await prisma.resume.findUnique({
      where: { id },
      select: { id: true, userId: true, isPublic: true, viewCount: true, title: true },
    });

    if (!resume) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (resume.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    return NextResponse.json({
      id: resume.id,
      isPublic: resume.isPublic,
      viewCount: (resume as any).viewCount || 0,
      title: resume.title,
      shareUrl: `/share/${id}`,
    });
  } catch (e) {
    console.error("Share info error:", e);
    return NextResponse.json({ error: "Failed to get sharing info" }, { status: 500 });
  }
}
