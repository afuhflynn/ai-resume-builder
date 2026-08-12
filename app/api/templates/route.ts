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

    // Sanitize thumbnails: replace missing /templates/* paths with placeholder
    const sanitized = templates.map((t) => ({
      ...t,
      thumbnail:
        t.thumbnail && t.thumbnail.startsWith("/templates/")
          ? "/place-holder.png"
          : t.thumbnail || "/place-holder.png",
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
