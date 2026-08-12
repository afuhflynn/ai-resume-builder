import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export async function GET() {
  await headers();
  try {
    const templates = await prisma.resumeTemplate.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        createdAt: "asc",
      },
      select: {
        id: true,
        name: true,
        description: true,
        thumbnail: true,
        isPremium: true,
        designJson: true,
      },
    });

    // Keep real thumbnails if present, fallback only when missing/empty
    // Previously this forced /templates/* to placeholder – now we allow real assets
    const sanitized = templates.map((t) => ({
      ...t,
      thumbnail: t.thumbnail && t.thumbnail.trim() !== "" ? t.thumbnail : "/place-holder.png",
      // All free initially per product decision Q7
      isPremium: false,
    }));

    return NextResponse.json(sanitized);
  } catch (error) {
    console.error("Error fetching templates:", error);
    return NextResponse.json(
      { error: "Failed to fetch templates" },
      { status: 500 }
    );
  }
}
