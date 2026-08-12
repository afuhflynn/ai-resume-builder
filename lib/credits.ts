import { prisma } from "./prisma";

export const AI_CREDIT_COSTS = {
  GENERATE_RESUME: 50,
  IMPROVE_SECTION: 10,
  COVER_LETTER: 20,
  PARSE_RESUME: 15,
  ATS_OPTIMIZATION: 25,
} as const;

export const FREE_TIER_CREDITS = 5;

export async function getUserCredits(userId: string): Promise<number> {
  const subscription = await prisma.subscription.findUnique({
    where: { userId },
    include: { billingPlan: true },
  });

  if (!subscription) {
    // Free tier: check if user has used any credits via AIUsage without subscription
    // For new users, give FREE_TIER_CREDITS trial credits
    const used = await prisma.aIUsage.aggregate({
      where: { userId },
      _sum: { creditsUsed: true },
    });
    const totalUsed = used._sum.creditsUsed || 0;
    const remaining = FREE_TIER_CREDITS - totalUsed;
    return Math.max(0, remaining);
  }

  // Unlimited credits for Pro/Team plans
  if (subscription.billingPlan.aiCredits === -1) {
    return -1; // -1 represents unlimited
  }

  // Calculate used credits this billing period
  const periodStart = new Date(subscription.currentPeriodEnd);
  periodStart.setMonth(periodStart.getMonth() - 1);

  const usedCredits = await prisma.aIUsage.aggregate({
    where: {
      userId,
      createdAt: {
        gte: periodStart,
        lte: subscription.currentPeriodEnd,
      },
    },
    _sum: {
      creditsUsed: true,
    },
  });

  const totalUsed = usedCredits._sum.creditsUsed || 0;
  const remaining = subscription.billingPlan.aiCredits - totalUsed;

  return Math.max(0, remaining);
}

export async function deductCredits(
  userId: string,
  action: keyof typeof AI_CREDIT_COSTS,
  metadata?: Record<string, any>
): Promise<{ success: boolean; remainingCredits: number; error?: string }> {
  const creditsNeeded = AI_CREDIT_COSTS[action];
  const available = await getUserCredits(userId);

  // Unlimited credits
  if (available === -1) {
    await prisma.aIUsage.create({
      data: {
        userId,
        action,
        creditsUsed: creditsNeeded,
        metadata: metadata || {},
      },
    });
    return { success: true, remainingCredits: -1 };
  }

  // Insufficient credits
  if (available < creditsNeeded) {
    return {
      success: false,
      remainingCredits: available,
      error: "Insufficient credits",
    };
  }

  // Deduct credits
  await prisma.aIUsage.create({
    data: {
      userId,
      action,
      creditsUsed: creditsNeeded,
      metadata: metadata || {},
    },
  });

  const newBalance = available - creditsNeeded;

  // Check for low credits alert (threshold: 10)
  const LOW_CREDIT_THRESHOLD = 10;
  if (newBalance < LOW_CREDIT_THRESHOLD) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user && user.email) {
      // Import dynamically to avoid circular dependencies if any
      const { sendLowCreditsAlert } = await import("@/lib/email/sender");
      sendLowCreditsAlert(user.email, newBalance).catch((err) =>
        console.error("Failed to send low credit alert:", err)
      );
    }
  }

  return { success: true, remainingCredits: newBalance };
}

export async function getCreditUsageHistory(
  userId: string,
  limit: number = 10
) {
  return await prisma.aIUsage.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getCreditStats(userId: string) {
  const subscription = await prisma.subscription.findUnique({
    where: { userId },
    include: { billingPlan: true },
  });

  if (!subscription) {
    const usedAgg = await prisma.aIUsage.aggregate({
      where: { userId },
      _sum: { creditsUsed: true },
    });
    const used = usedAgg._sum.creditsUsed || 0;
    const remaining = Math.max(0, FREE_TIER_CREDITS - used);
    return {
      total: FREE_TIER_CREDITS,
      used,
      remaining,
      unlimited: false,
    };
  }

  const unlimited = subscription.billingPlan.aiCredits === -1;

  if (unlimited) {
    const periodStart = new Date(subscription.currentPeriodEnd);
    periodStart.setMonth(periodStart.getMonth() - 1);

    const usedCredits = await prisma.aIUsage.aggregate({
      where: {
        userId,
        createdAt: {
          gte: periodStart,
          lte: subscription.currentPeriodEnd,
        },
      },
      _sum: {
        creditsUsed: true,
      },
    });

    return {
      total: -1,
      used: usedCredits._sum.creditsUsed || 0,
      remaining: -1,
      unlimited: true,
    };
  }

  const remaining = await getUserCredits(userId);
  const total = subscription.billingPlan.aiCredits;
  const used = total - remaining;

  return {
    total,
    used,
    remaining,
    unlimited: false,
  };
}
