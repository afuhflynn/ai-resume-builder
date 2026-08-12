// app/api/resumes/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ajAuth } from "@/lib/arcjet";
import { headers } from "next/headers";

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const decision = await ajAuth.protect(req, {
    requested: 2,
    userId: session.user.id,
  });

  if (decision.isDenied()) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const {
      title,
      industry,
      regionalStandard,
      templateId,
      fullName,
      jobTitle,
      email,
      phone,
      location,
      website,
      linkedin,
      x,
      professionalSummary,
      experiences,
      skills,
      projects,
      educations,
      certifications,
      leadership,
      references,
      portfolioLinks,
      designConfig,
      format,
      isBlackWhite,
      colorTheme,
    } = body;
    if (!title) {
      return NextResponse.json(
        { error: "Resume Title is required" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get default template if not provided
    const defaultTemplate = await prisma.resumeTemplate.findFirst({
      where: { name: { equals: "Modern", mode: "insensitive" } },
    });

    let resume;

    if (templateId) {
      // Try find by ID first, then by name (slug fallback like "modern")
      let resumeTemplate: any = null;
      try {
        resumeTemplate = await prisma.resumeTemplate.findUnique({
          where: { id: templateId },
        });
      } catch {
        // id may not be cuid, ignore
      }

      if (!resumeTemplate) {
        resumeTemplate = await prisma.resumeTemplate.findFirst({
          where: {
            OR: [
              { name: { equals: templateId, mode: "insensitive" } },
              { name: { contains: templateId, mode: "insensitive" } },
            ],
          },
        });
      }

      if (!resumeTemplate) {
        console.warn(`Template ${templateId} not found, using fallback`);
        resumeTemplate = defaultTemplate;
      }

      if (resumeTemplate) {
        console.log(`Using template: ${resumeTemplate.name}`);
        const design = resumeTemplate.designJson as any;
        resume = await prisma.resume.create({
          data: {
            userId: session.user.id,
            title: title || resumeTemplate.name,
            templateId: resumeTemplate.id,
            colorTheme: colorTheme || design?.colors?.primary || "#334155",
            industry: industry || null,
            regionalStandard: regionalStandard || null,
            fullName:
              fullName ||
              design?.sampleData?.personalInfo?.fullName ||
              user.fullName ||
              session.user.name ||
              "",
            jobTitle:
              jobTitle ||
              design?.sampleData?.personalInfo?.jobTitle ||
              "",
            email:
              email ||
              design?.sampleData?.personalInfo?.email ||
              session.user.email ||
              "",
            phone:
              phone ||
              design?.sampleData?.personalInfo?.phone ||
              user.phone ||
              "",
            location:
              location ||
              design?.sampleData?.personalInfo?.location ||
              user.location ||
              "",
            website:
              website ||
              design?.sampleData?.personalInfo?.website ||
              user.website ||
              "",
            linkedin:
              linkedin ||
              design?.sampleData?.personalInfo?.linkedin ||
              user.linkedin ||
              "",
            x:
              x ||
              design?.sampleData?.personalInfo?.x ||
              user.x ||
              "",
            profile: session.user.image,
            professionalSummary:
              professionalSummary ||
              design?.sampleData?.summary ||
              user.bio ||
              "",
            experiences:
              experiences ||
              design?.sampleData?.experience ||
              [],
            skills:
              skills ||
              design?.sampleData?.skills ||
              [],
            projects:
              projects ||
              design?.sampleData?.projects ||
              [],
            educations:
              educations ||
              design?.sampleData?.education ||
              [],
            certifications: certifications || [],
            leadership: leadership || [],
            references: references || [],
            portfolioLinks: portfolioLinks || [],
            designConfig: designConfig || { glassEnabled: false, layout: "single_column", colorScheme: "color" },
            format: format || templateId || "modern",
            isBlackWhite: isBlackWhite || false,
            thumbnailUrl: resumeTemplate.thumbnail,
            isPublic: false,
            completeness: 100,
          },
          include: { template: true },
        });
      } else {
        // No template at all - create blank
        resume = await prisma.resume.create({
          data: {
            userId: session.user.id,
            title,
            templateId: defaultTemplate?.id,
            colorTheme: colorTheme || "#334155",
            industry: industry || null,
            regionalStandard: regionalStandard || null,
            fullName: fullName || "",
            jobTitle: jobTitle || "",
            email: email || "",
            phone: phone || "",
            location: location || "",
            website: website || "",
            linkedin: linkedin || "",
            x: x || user.x || "",
            profile: "",
            professionalSummary: professionalSummary || "",
            experiences: experiences || [],
            skills: skills || [],
            projects: projects || [],
            educations: educations || [],
            certifications: certifications || [],
            leadership: leadership || [],
            references: references || [],
            portfolioLinks: portfolioLinks || [],
            designConfig: designConfig || {},
            format: format || "modern",
            isBlackWhite: isBlackWhite || false,
            completeness: 0,
          },
          include: { template: true },
        });
      }
    } else {
      // No templateId provided
      resume = await prisma.resume.create({
        data: {
          userId: session.user.id,
          title,
          templateId: defaultTemplate?.id,
          colorTheme: colorTheme || "#334155",
          industry: industry || null,
          regionalStandard: regionalStandard || null,
          fullName: fullName || "",
          jobTitle: jobTitle || "",
          email: email || "",
          phone: phone || "",
          location: location || "",
          website: website || "",
          linkedin: linkedin || "",
          x: x || user.x || "",
          profile: "",
          professionalSummary: professionalSummary || "",
          experiences: experiences || [],
          skills: skills || [],
          projects: projects || [],
          educations: educations || [],
          certifications: certifications || [],
          leadership: leadership || [],
          references: references || [],
          portfolioLinks: portfolioLinks || [],
          designConfig: designConfig || {},
          format: format || "modern",
          isBlackWhite: isBlackWhite || false,
          completeness: 0,
        },
        include: { template: true },
      });
    }

    // Calculate completeness – expanded
    let completeness = 0;
    if (resume.fullName) completeness += 15;
    if (resume.email) completeness += 5;
    if (resume.professionalSummary) completeness += 10;
    if (Array.isArray(resume.experiences) && resume.experiences.length > 0) completeness += 20;
    if (Array.isArray(resume.educations) && resume.educations.length > 0) completeness += 10;
    if (Array.isArray(resume.skills) && resume.skills.length > 0) completeness += 10;
    if (Array.isArray(resume.projects) && resume.projects.length > 0) completeness += 5;
    if (Array.isArray((resume as any).certifications) && (resume as any).certifications.length > 0) completeness += 5;
    if (Array.isArray((resume as any).leadership) && (resume as any).leadership.length > 0) completeness += 5;
    if (Array.isArray((resume as any).references) && (resume as any).references.length > 0) completeness += 5;
    if (Array.isArray((resume as any).portfolioLinks) && (resume as any).portfolioLinks.length > 0) completeness += 5;

    await prisma.resume.update({
      where: { id: resume.id },
      data: { completeness: Math.min(completeness, 100) },
    });

    generateResumeAssets(resume.id).catch((error) => {
      console.error("Failed to generate resume assets:", error);
    });

    // Standardized return: id + resumeId + resume for DX (handles both old and new clients)
    return NextResponse.json(
      {
        id: resume.id,
        resumeId: resume.id,
        resume: resume,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create resume error:", error);
    return NextResponse.json(
      { error: "Failed to create resume" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const sessionHeaders = await headers();
  try {
    const session = await auth.api.getSession({
      headers: sessionHeaders,
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 10);

    const skip = (page - 1) * limit;

    const [resumes, total] = await Promise.all([
      prisma.resume.findMany({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.resume.count({
        where: { userId: session.user.id },
      }),
    ]);

    return NextResponse.json({
      data: resumes,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Fetch resumes error:", error);
    return NextResponse.json(
      { error: "Failed to fetch resumes" },
      { status: 500 }
    );
  }
}

// Helper function to generate PDF and thumbnail - resilient version
async function generateResumeAssets(resumeId: string) {
  try {
    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
      include: { template: true },
    });

    if (!resume) {
      throw new Error("Resume not found");
    }

    const { generateResumePDFWYSIWYG, generateResumeThumbnailWYSIWYG } = await import(
      "@/lib/resume-pdf-service"
    );
    const { FileUploadService } = await import("@/lib/file-upload-service");

    const fileUploadService = new FileUploadService();

    let pdfPath: string | null = null;
    let thumbnailPath: string | null = null;

    // Generate WYSIWYG PDF – true pixel-perfect via Puppeteer HTML
    try {
      const pdfBuffer = await generateResumePDFWYSIWYG(resume);
      pdfPath = await fileUploadService.savePDF(
        resume.userId,
        resume.id,
        pdfBuffer
      );
    } catch (pdfErr) {
      console.error(`Failed to generate/save WYSIWYG PDF for ${resumeId}:`, pdfErr);
    }

    // Generate Thumbnail WYSIWYG – same HTML source for consistency
    try {
      const thumbnailBuffer = await generateResumeThumbnailWYSIWYG(resume);
      thumbnailPath = await fileUploadService.saveThumbnail(
        resume.userId,
        resume.id,
        thumbnailBuffer
      );

      if (thumbnailPath) {
        await prisma.resume.update({
          where: { id: resumeId },
          data: { thumbnailUrl: thumbnailPath },
        });
      }
    } catch (thumbErr) {
      console.error(`Failed to generate/save thumbnail for ${resumeId}:`, thumbErr);
      // Set placeholder so UI doesn't show empty src
      try {
        await prisma.resume.update({
          where: { id: resumeId },
          data: { thumbnailUrl: "/place-holder.png" },
        });
      } catch {}
    }

    console.log(`Successfully generated assets for resume ${resumeId}`, { pdfPath, thumbnailPath });
    return { pdfPath, thumbnailPath };
  } catch (error) {
    console.error(`Error generating assets for resume ${resumeId}:`, error);
    // Don't throw - allow resume creation to succeed even if assets fail
    return { pdfPath: null, thumbnailPath: "/place-holder.png" };
  }
}
