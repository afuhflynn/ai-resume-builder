import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

const STATUSES = ["Applied", "Interviewing", "Offer", "Rejected", "Accepted", "Withdrawn"] as const;
const PRIORITIES = ["Low", "Medium", "High"] as const;

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const app = await prisma.jobApplication.findUnique({
      where: { id },
      include: { resume: { select: { id: true, title: true, thumbnailUrl: true } } },
    });

    if (!app) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (app.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    return NextResponse.json(app);
  } catch (e) {
    console.error("JobApplication GET error:", e);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const existing = await prisma.jobApplication.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const body = await req.json();
    const {
      company,
      position,
      status,
      interviewDate,
      contacts,
      priority,
      salaryMin,
      salaryMax,
      salaryRange,
      currency,
      location,
      notes,
      resumeId,
      appliedDate,
    } = body;

    if (status && !STATUSES.includes(status)) {
      return NextResponse.json({ error: `Invalid status ${STATUSES.join(", ")}` }, { status: 400 });
    }
    if (priority && !PRIORITIES.includes(priority)) {
      return NextResponse.json({ error: `Invalid priority ${PRIORITIES.join(", ")}` }, { status: 400 });
    }

    if (resumeId) {
      const resume = await prisma.resume.findFirst({ where: { id: resumeId, userId: session.user.id } });
      if (!resume) return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    const updated = await prisma.jobApplication.update({
      where: { id },
      data: {
        company: company ?? undefined,
        position: position ?? undefined,
        status: status ?? undefined,
        interviewDate: interviewDate !== undefined ? (interviewDate ? new Date(interviewDate) : null) : undefined,
        contacts: contacts !== undefined ? contacts : undefined,
        priority: priority ?? undefined,
        salaryMin: salaryMin !== undefined ? (salaryMin ? parseInt(String(salaryMin), 10) : null) : undefined,
        salaryMax: salaryMax !== undefined ? (salaryMax ? parseInt(String(salaryMax), 10) : null) : undefined,
        salaryRange: salaryRange !== undefined ? salaryRange : undefined,
        currency: currency ?? undefined,
        location: location !== undefined ? location : undefined,
        notes: notes !== undefined ? notes : undefined,
        resumeId: resumeId !== undefined ? resumeId : undefined,
        appliedDate: appliedDate ? new Date(appliedDate) : undefined,
      },
      include: { resume: { select: { id: true, title: true, thumbnailUrl: true } } },
    });

    return NextResponse.json(updated);
  } catch (e) {
    console.error("JobApplication PUT error:", e);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const existing = await prisma.jobApplication.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
    if (existing.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    await prisma.jobApplication.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("JobApplication DELETE error:", e);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
