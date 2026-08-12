import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { sendWelcomeEmail } from "@/lib/email/sender";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Ensure user has a free subscription for AI credits
    try {
      const existingSub = await prisma.subscription.findUnique({
        where: { userId: user.id },
      });
      if (!existingSub) {
        const freePlan = await prisma.billingPlan.findFirst({
          where: { name: { in: ["Free", "Starter"] }, isActive: true },
          orderBy: { priceCents: "asc" },
        });
        if (freePlan) {
          await prisma.subscription.create({
            data: {
              userId: user.id,
              billingPlanId: freePlan.id,
              status: "active",
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            },
          });
        }
      }
    } catch (subErr) {
      console.error("Failed to create free subscription:", subErr);
      // Don't fail welcome if subscription creation fails
    }

    // Check if welcome email already sent (optional, if we track it)
    // For now, we assume the client calls this once after signup

    await sendWelcomeEmail(user.email, user.name || "User");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending welcome email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
