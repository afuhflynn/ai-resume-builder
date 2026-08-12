import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

const STATUSES = ["Applied", "Interviewing", "Offer", "Rejected", "Accepted", "Withdrawn"] as const;
const PRIORITIES = ["Low", "Medium", "High"] as const;

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const q = searchParams.get("q");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = Math.min(parseInt(searchParams.get("limit") || "50", 10), 100);

    const where: any = { userId: session.user.id };
    if (status && STATUSES.includes(status as any)) where.status = status;
    if (priority && PRIORITIES.includes(priority as any)) where.priority = priority;
    if (q) {
      where.OR = [
        { company: { contains: q, mode: "insensitive" } },
        { position: { contains: q, mode: "insensitive" } },
        { location: { contains: q, mode: "insensitive" } },
      ];
    }

    const [total, data] = await Promise.all([
      prisma.jobApplication.count({ where }),
      prisma.jobApplication.findMany({
        where,
        orderBy: [{ updatedAt: "desc" }],
        skip: (page - 1) * limit,
        take: limit,
        include: { resume: { select: { id: true, title: true, thumbnailUrl: true } } },
      }),
    ]);

    return NextResponse.json({
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      pipeline: STATUSES,
    });
  } catch (e) {
    console.error("JobApplications GET error:", e);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const {
      company,
      position,
      status = "Applied",
      interviewDate,
      contacts = [],
      priority = "Medium",
      salaryMin,
      salaryMax,
      salaryRange,
      currency = "USD",
      location,
      notes,
      resumeId,
      appliedDate,
    } = body;

    if (!company || !position) {
      return NextResponse.json({ error: "company and position required" }, { status: 400 });
    }

    if (!STATUSES.includes(status)) {
      return NextResponse.json({ error: `Invalid status, must be one of ${STATUSES.join(", ")}` }, { status: 400 });
    }

    // Validate resumeId ownership if provided
    if (resumeId) {
      const resume = await prisma.resume.findFirst({ where: { id: resumeId, userId: session.user.id } });
      if (!resume) return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    const created = await prisma.jobApplication.create({
      data: {
        userId: session.user.id,
        resumeId: resumeId || null,
        company,
        position,
        status,
        interviewDate: interviewDate ? new Date(interviewDate) : null,
        contacts: Array.isArray(contacts) ? contacts : [],
        priority: PRIORITIES.includes(priority) ? priority : "Medium",
        salaryMin: salaryMin ? parseInt(String(salaryMin), 10) : null,
        salaryMax: salaryMax ? parseInt(String(salaryMax), 10) : null,
        salaryRange: salaryRange || (salaryMin && salaryMax ? `$${salaryMin}-$${salaryMax}` : null),
        currency,
        location: location || null,
        notes: notes || null,
        appliedDate: appliedDate ? new Date(appliedDate) : new Date(),
      },
      include: { resume: { select: { id: true, title: true, thumbnailUrl: true } } },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    console.error("JobApplications POST error:", e);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}
