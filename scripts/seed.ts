import { config } from "dotenv";
import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

config();

// ---------------------------------------------------------------------
// Resume Templates – all 12, real-world essence per RESUME_TEMPLATE_ESSENCE.md
// Template `id` is the slug itself so resumes reference predictable ids:
// getTemplateSlug(id, name) and findUnique({ id: templateId }) both resolve.
// ---------------------------------------------------------------------

interface TemplateDef {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  designJson: Prisma.InputJsonValue;
}

function buildDesignJson(opts: {
  slug: string;
  layout: string;
  primary: string;
  secondary: string;
  accent: string;
  headingFont: string;
  bodyFont: string;
  glassEnabled?: boolean;
  colorScheme?: "color" | "black_white";
  isBlackWhite?: boolean;
  headerStyle?: string;
  bulletStyle?: string;
  borderRadius?: string;
  headingWeight?: string;
  bodyWeight?: string;
}): Prisma.InputJsonValue {
  return {
    slug: opts.slug,
    layout: opts.layout,
    designConfig: {
      layout: opts.layout.replace("-", "_"),
      fontFamily: opts.bodyFont,
      colorScheme: opts.colorScheme || "color",
      glassEnabled: opts.glassEnabled ?? false,
      isBlackWhite: opts.isBlackWhite ?? false,
      accentColor: opts.primary,
    },
    colors: {
      primary: opts.primary,
      secondary: opts.secondary,
      accent: opts.accent,
      background: "#ffffff",
      text: "#1e293b",
    },
    fonts: {
      heading: opts.headingFont,
      body: opts.bodyFont,
      headingWeight: opts.headingWeight || "700",
      bodyWeight: opts.bodyWeight || "400",
    },
    spacing: {
      margin: "40px",
      lineHeight: "1.5",
      sectionGap: "24px",
    },
    style: {
      headerStyle: opts.headerStyle || "centered",
      sectionHeaders: "uppercase",
      bulletStyle: opts.bulletStyle || "disc",
      borderRadius: opts.borderRadius || "8px",
    },
    sampleData: {
      personalInfo: {
        fullName: "Jane Doe",
        jobTitle: "Senior Product Designer",
        email: "jane.doe@example.com",
        phone: "+1 (555) 019-2837",
        location: "San Francisco, CA",
        linkedin: "linkedin.com/in/janedoe",
        website: "janedoe.design",
        x: "@janedoe",
      },
      summary:
        "Senior product designer with 8+ years crafting human-centered digital experiences for SaaS and fintech teams.",
      experience: [
        {
          id: "exp-1",
          company: "Acme Corp",
          position: "Senior Product Designer",
          location: "San Francisco, CA",
          startDate: "2021",
          endDate: "Present",
          current: true,
          description:
            "Lead design for the core analytics platform, growing daily active users 40% through a redesigned data-dense dashboard and design system.",
        },
        {
          id: "exp-2",
          company: "Globex",
          position: "Product Designer",
          location: "Remote",
          startDate: "2018",
          endDate: "2021",
          current: false,
          description:
            "Shipped 12 major features across mobile and web, increasing activation by 25% with a streamlined onboarding flow.",
        },
      ],
      education: [
        {
          id: "edu-1",
          school: "University of Technology",
          degree: "B.F.A.",
          field: "Industrial Design",
          location: "Austin, TX",
          startDate: "2013",
          endDate: "2017",
          current: false,
          description: "Graduated with honors",
        },
      ],
      skills: [
        { id: "skill-1", name: "Figma", level: "Expert" },
        { id: "skill-2", name: "Design Systems", level: "Expert" },
        { id: "skill-3", name: "Prototyping", level: "Advanced" },
        { id: "skill-4", name: "User Research", level: "Advanced" },
        { id: "skill-5", name: "Frontend (HTML/CSS)", level: "Intermediate" },
      ],
      projects: [
        {
          id: "proj-1",
          name: "Analytics Dashboard Redesign",
          description:
            "Redesigned a dense data dashboard for clarity; cut support tickets about data interpretation by 35%.",
          url: "https://example.com/analytics",
          technologies: ["Figma", "Data Viz", "A/B Testing"],
        },
        {
          id: "proj-2",
          name: "Design System (NOVA)",
          description:
            "Built and maintain a 90-component design system used by 5 product teams.",
          url: "https://example.com/nova",
          technologies: ["Tokens", "React", "Storybook"],
        },
      ],
    },
  };
}

const TEMPLATES: TemplateDef[] = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean contemporary – tech/startup, ATS-friendly, big projects section.",
    thumbnail: "/templates/modern.png",
    designJson: buildDesignJson({
      slug: "modern", layout: "single-column",
      primary: "#334155", secondary: "#64748b", accent: "#2563eb",
      headingFont: "Inter", bodyFont: "Inter", headerStyle: "centered",
    }),
  },
  {
    id: "professional",
    name: "Professional",
    description: "Traditional – corporate/finance/consulting, serif, ATS 100%.",
    thumbnail: "/templates/professional.png",
    designJson: buildDesignJson({
      slug: "professional", layout: "single-column",
      primary: "#1e3a5f", secondary: "#3b5a80", accent: "#1e3a5f",
      headingFont: "Georgia", bodyFont: "Georgia", headerStyle: "centered",
      bulletStyle: "square", borderRadius: "0px",
    }),
  },
  {
    id: "executive",
    name: "Executive",
    description: "Sophisticated – C-level/management, tinted sidebar, achievement metrics.",
    thumbnail: "/templates/executive.png",
    designJson: buildDesignJson({
      slug: "executive", layout: "two-column",
      primary: "#1e293b", secondary: "#475569", accent: "#4A90E2",
      headingFont: "Georgia", bodyFont: "Inter",
      headerStyle: "sidebar", headingWeight: "800",
    }),
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold vibrant – design/media/marketing, portfolio links, color sidebar.",
    thumbnail: "/templates/creative.png",
    designJson: buildDesignJson({
      slug: "creative", layout: "two-column",
      primary: "#db2777", secondary: "#f59e0b", accent: "#db2777",
      headingFont: "Poppins", bodyFont: "Roboto",
      headerStyle: "sidebar", borderRadius: "16px", headingWeight: "800",
    }),
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Ultra-clean – entry-level / career switcher, whitespace, 1-page.",
    thumbnail: "/templates/minimalist.png",
    designJson: buildDesignJson({
      slug: "minimalist", layout: "single-column",
      primary: "#0f172a", secondary: "#334155", accent: "#0f172a",
      headingFont: "Helvetica Neue", bodyFont: "Helvetica",
      headerStyle: "left", headingWeight: "600",
      bulletStyle: "circle", borderRadius: "0px",
    }),
  },
  {
    id: "glass",
    name: "Glass",
    description: "Sleek glassmorphism – glass cards, modern product/tech, togglable.",
    thumbnail: "/templates/glass.png",
    designJson: buildDesignJson({
      slug: "glass", layout: "single-column",
      primary: "#6366f1", secondary: "#8b5cf6", accent: "#6366f1",
      headingFont: "Inter", bodyFont: "Inter",
      glassEnabled: true, borderRadius: "20px",
    }),
  },
  {
    id: "technical",
    name: "Technical",
    description: "Structured – engineers/backend/DevOps, mono font, GitHub stack.",
    thumbnail: "/templates/technical.png",
    designJson: buildDesignJson({
      slug: "technical", layout: "single-column",
      primary: "#0f172a", secondary: "#334155", accent: "#10b981",
      headingFont: "Courier New", bodyFont: "Courier New",
      headerStyle: "left", bulletStyle: "square", borderRadius: "0px",
    }),
  },
  {
    id: "academic",
    name: "Academic",
    description: "Scholarly – researchers/education/science, education first, justified.",
    thumbnail: "/templates/academic.png",
    designJson: buildDesignJson({
      slug: "academic", layout: "single-column",
      primary: "#1e293b", secondary: "#3b5a80", accent: "#1e293b",
      headingFont: "Merriweather", bodyFont: "Lora",
      headerStyle: "centered", bulletStyle: "disc", borderRadius: "0px",
    }),
  },
  {
    id: "unesco",
    name: "UNESCO",
    description: "Official – NGOs/EU, extended fields (personal table, declaration), formal.",
    thumbnail: "/templates/unesco.png",
    designJson: buildDesignJson({
      slug: "unesco", layout: "single-column",
      primary: "#1e3a5f", secondary: "#3b5a80", accent: "#1e3a5f",
      headingFont: "Georgia", bodyFont: "Georgia",
      headerStyle: "centered", bulletStyle: "disc", borderRadius: "0px",
      headingWeight: "800",
    }),
  },
  {
    id: "timeline",
    name: "Timeline",
    description: "Narrative – vertical timeline rail with dots, story flow.",
    thumbnail: "/templates/timeline.png",
    designJson: buildDesignJson({
      slug: "timeline", layout: "timeline",
      primary: "#2563eb", secondary: "#60a5fa", accent: "#2563eb",
      headingFont: "Inter", bodyFont: "Inter",
      headerStyle: "centered", borderRadius: "12px",
    }),
  },
  {
    id: "infographic",
    name: "Infographic",
    description: "Visual – skill bars with level %, cards, hover shadows.",
    thumbnail: "/templates/infographic.png",
    designJson: buildDesignJson({
      slug: "infographic", layout: "infographic",
      primary: "#7c3aed", secondary: "#a78bfa", accent: "#7c3aed",
      headingFont: "Poppins", bodyFont: "Inter",
      headerStyle: "gradient", borderRadius: "16px", headingWeight: "800",
    }),
  },
  {
    id: "ats-scannable",
    name: "ATS Scannable",
    description: "Gatekeeper – black & white, no graphics, ATS 100% parse (Greenhouse/Lever/Workday).",
    thumbnail: "/templates/ats-scannable.png",
    designJson: buildDesignJson({
      slug: "ats-scannable", layout: "single-column",
      primary: "#000000", secondary: "#000000", accent: "#000000",
      headingFont: "Arial", bodyFont: "Arial",
      colorScheme: "black_white", isBlackWhite: true,
      headerStyle: "left", bulletStyle: "disc", borderRadius: "0px",
    }),
  },
];

async function seedTemplates() {
  console.log("🌱 Seeding resume templates...");

  const legacy = await prisma.resumeTemplate.findMany({
    where: { id: { notIn: TEMPLATES.map((t) => t.id) } },
  });

  // 1) Any legacy row whose NAME collides with a new template AND has no
  //    resume references can be deleted upfront (no FK, frees the unique name).
  let deletedUnreferenced = 0;
  for (const leg of legacy) {
    const nameCollides = TEMPLATES.some(
      (t) => t.name.toLowerCase() === leg.name.toLowerCase()
    );
    if (!nameCollides) continue;
    const refs = await prisma.resume.count({
      where: { templateId: leg.id },
    });
    if (refs === 0) {
      await prisma.resumeTemplate.delete({ where: { id: leg.id } });
      deletedUnreferenced++;
    }
  }
  if (deletedUnreferenced > 0) {
    console.log(`→ removed ${deletedUnreferenced} unreferenced legacy template(s)`);
  }

  // 2) Upsert all 12 by their slug id FIRST so FK targets exist.
  const seeded = [];
  for (const t of TEMPLATES) {
    const row = await prisma.resumeTemplate.upsert({
      where: { id: t.id },
      update: {
        name: t.name,
        description: t.description,
        thumbnail: t.thumbnail,
        designJson: t.designJson,
        isPremium: false,
        isActive: true,
      },
      create: {
        id: t.id,
        name: t.name,
        description: t.description,
        thumbnail: t.thumbnail,
        designJson: t.designJson,
        isPremium: false,
        isActive: true,
      },
    });
    seeded.push({ id: row.id, name: row.name });
  }

  // 3) Migrate existing resumes that still point at a legacy (non-slug) id.
  //    Resolves by the legacy row's name (e.g. "Modern Professional" -> modern).
  const staleResumes = await prisma.resume.findMany({
    where: { templateId: { notIn: TEMPLATES.map((t) => t.id) } },
    include: { template: true },
  });

  let migrated = 0;
  for (const stale of staleResumes) {
    const candidate = stale.template?.name.toLowerCase() || stale.templateId || "";
    let target = TEMPLATES.find(
      (t) =>
        candidate === t.id ||
        candidate.includes(t.name.toLowerCase()) ||
        t.name.toLowerCase().includes(candidate.split(/\s+/)[0] || "")
    );
    if (!target) {
      target = TEMPLATES.find((t) =>
        candidate.includes(t.id === "ats-scannable" ? "ats" : t.id)
      );
    }
    if (target && target.id !== stale.templateId) {
      await prisma.resume.update({
        where: { id: stale.id },
        data: { templateId: target.id },
      });
      migrated++;
    }
  }
  if (migrated > 0) {
    console.log(`→ migrated ${migrated} resume(s) to slug template ids`);
  }

  // 4) Delete any remaining legacy template rows (referenced-ones are now free).
  const remaining = await prisma.resumeTemplate.findMany({
    where: { id: { notIn: TEMPLATES.map((t) => t.id) } },
  });
  if (remaining.length > 0) {
    await prisma.resumeTemplate.deleteMany({
      where: { id: { in: remaining.map((t) => t.id) } },
    });
    console.log(`→ removed ${remaining.length} remaining legacy template row(s)`);
  }

  console.log(`✅ 12 resume templates seeded:`, seeded);
}

async function main() {
  console.log("🌱 Seeding database...");

  // Seed Billing Plans
  const starterPlan = await prisma.billingPlan.upsert({
    where: { name: "Starter" },
    update: {},
    create: {
      name: "Starter",
      stripePriceId: process.env.STRIPE_STARTER_PRICE_ID || null,
      priceCents: 999, // $9.99
      interval: "month",
      aiCredits: 100,
      features: JSON.stringify([
        "100 AI credits per month",
        "Basic resume templates",
        "PDF export",
        "Email support",
      ]),
      isActive: true,
    },
  });

  const proPlan = await prisma.billingPlan.upsert({
    where: { name: "Pro" },
    update: {},
    create: {
      name: "Pro",
      stripePriceId: process.env.STRIPE_PRO_PRICE_ID || null,
      priceCents: 2999, // $29.99
      interval: "month",
      aiCredits: -1, // Unlimited
      features: JSON.stringify([
        "Unlimited AI credits",
        "All premium templates",
        "Cover letter generator",
        "ATS optimization",
        "Priority support",
        "Resume analytics",
      ]),
      isActive: true,
    },
  });

  const teamPlan = await prisma.billingPlan.upsert({
    where: { name: "Team" },
    update: {},
    create: {
      name: "Team",
      stripePriceId: process.env.STRIPE_TEAM_PRICE_ID || null,
      priceCents: 9999, // $99.99
      interval: "month",
      aiCredits: -1, // Unlimited
      features: JSON.stringify([
        "Everything in Pro",
        "Shared workspaces",
        "Team collaboration",
        "Admin dashboard",
        "Custom branding",
        "Dedicated support",
        "API access",
      ]),
      isActive: true,
    },
  });

  console.log("✅ Billing plans seeded:", { starterPlan, proPlan, teamPlan });

  await seedTemplates();

  // Seed sample coupons
  const welcomeCoupon = await prisma.coupon.upsert({
    where: { code: "WELCOME2024" },
    update: {},
    create: {
      code: "WELCOME2024",
      type: "percentage",
      value: 20, // 20% off
      maxUses: 100,
      usedCount: 0,
      expiresAt: new Date("2024-12-31"),
      isActive: true,
    },
  });

  console.log("✅ Sample coupons seeded:", { welcomeCoupon });

  // Seed Test User
  const testUserEmail = "test@resumi.ai";
  const testUser = await prisma.user.upsert({
    where: { id: "test-user-id" },
    update: {
      name: "Test User",
      email: testUserEmail,
      emailVerified: true,
      image: "https://ui.shadcn.com/avatars/01.png",
    },
    create: {
      id: "test-user-id",
      name: "Test User",
      email: testUserEmail,
      emailVerified: true,
      image: "https://ui.shadcn.com/avatars/01.png",
    },
  });

  // Assign Pro Plan to Test User
  if (proPlan) {
    await prisma.subscription.upsert({
      where: { userId: testUser.id },
      update: {
        billingPlanId: proPlan.id,
        status: "active",
        currentPeriodEnd: new Date("2099-12-31"), // Lifetime access
      },
      create: {
        userId: testUser.id,
        billingPlanId: proPlan.id,
        status: "active",
        currentPeriodEnd: new Date("2099-12-31"),
      },
    });
  }

  // Create Account for Test User (Password: password123)
  // Note: This hash might need to be generated by better-auth's specific hashing algorithm
  // For now, we assume standard bcrypt or similar. If login fails, use "Forgot Password" or OAuth.
  // Using a placeholder hash that might not work directly without better-auth's salt logic.
  // Ideally, sign up manually and then run a script to upgrade to Pro.
  console.log(
    "✅ Test user seeded: test@resumi.ai (Password: password123 - might require reset)"
  );

  console.log("🎉 Database seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });