import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { nanoid } from "nanoid";
import { headers } from "next/headers";

/**
 * @swagger
 * /api/referral:
 *   post:
 *     summary: Generate a new referral code
 *     description: Creates a unique referral code for the authenticated user. If a user already has an active code, it returns the existing one.
 *     tags:
 *       - Referral
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Successfully returned a referral code.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: string
 *                   description: The user's referral code.
 *       '401':
 *         description: Unauthorized. User is not authenticated.
 *       '500':
 *         description: Internal server error.
 */
export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user already has an active referral code
    const existingReferral = await prisma.referral.findFirst({
      where: {
        referrerId: session.user.id,
        status: "active",
      },
    });

    if (existingReferral) {
      return NextResponse.json({ code: existingReferral.code });
    }

    // Generate a new unique referral code
    const newCode = nanoid(8); // Generates a URL-friendly 8-character string

    const newReferral = await prisma.referral.create({
      data: {
        code: newCode,
        referrerId: session.user.id,
        referredId: null, // Null until someone uses the code - schema now nullable
        status: "active",
        creditsAwarded: 50,
      },
    });

    return NextResponse.json({ code: newReferral.code });
  } catch (error) {
    console.error("Error generating referral code:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
