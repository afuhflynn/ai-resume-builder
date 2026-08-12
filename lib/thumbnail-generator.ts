// lib/resume/thumbnail-generator.ts
import puppeteer from "puppeteer";
import sharp from "sharp";
import { Resume, ResumeTemplate } from "@prisma/client";

interface ResumeWithTemplate extends Resume {
  template?: ResumeTemplate | null;
}

// Generate HTML representation of the resume
function generateResumeHTML(resume: ResumeWithTemplate): string {
  const primaryColor = resume.colorTheme || "#2563eb";

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      padding: 40px;
      background: white;
      width: 794px; /* A4 width at 96 DPI */
      min-height: 1123px; /* A4 height at 96 DPI */
    }
    .header {
      border-bottom: 3px solid ${primaryColor};
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .full-name {
      font-size: 32px;
      font-weight: bold;
      color: ${primaryColor};
      margin-bottom: 8px;
    }
    .job-title {
      font-size: 18px;
      color: #64748b;
      margin-bottom: 12px;
    }
    .contact-info {
      display: flex;
      flex-wrap: wrap;
      gap: 15px;
      font-size: 12px;
      color: #475569;
    }
    .section {
      margin-top: 30px;
    }
    .section-title {
      font-size: 16px;
      font-weight: bold;
      color: ${primaryColor};
      text-transform: uppercase;
      border-bottom: 2px solid ${primaryColor};
      padding-bottom: 8px;
      margin-bottom: 15px;
    }
    .experience-item, .education-item {
      margin-bottom: 20px;
    }
    .company-name, .institution-name {
      font-size: 14px;
      font-weight: bold;
      color: #1e293b;
    }
    .job-role {
      font-size: 13px;
      color: #475569;
      margin-top: 4px;
    }
    .date-range {
      font-size: 11px;
      color: #64748b;
      margin-top: 4px;
    }
    .description {
      font-size: 12px;
      color: #334155;
      margin-top: 8px;
      line-height: 1.6;
    }
    .skills-container {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .skill-tag {
      background-color: ${primaryColor}20;
      color: ${primaryColor};
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 500;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="full-name">${resume.fullName || "Your Name"}</div>
    <div class="job-title">${resume.jobTitle || "Job Title"}</div>
    <div class="contact-info">
      ${resume.email ? `<span>${resume.email}</span>` : ""}
      ${resume.phone ? `<span>• ${resume.phone}</span>` : ""}
      ${resume.location ? `<span>• ${resume.location}</span>` : ""}
      ${resume.linkedin ? `<span>• LinkedIn</span>` : ""}
    </div>
  </div>

  ${
    resume.professionalSummary
      ? `
    <div class="section">
      <div class="section-title">Professional Summary</div>
      <div class="description">${resume.professionalSummary}</div>
    </div>
  `
      : ""
  }

  ${
    resume.experiences &&
    Array.isArray(resume.experiences) &&
    resume.experiences.length > 0
      ? `
    <div class="section">
      <div class="section-title">Experience</div>
      ${resume.experiences
        .map(
          (exp: any) => `
        <div class="experience-item">
          <div class="company-name">${exp.company || ""}</div>
          <div class="job-role">${exp.position || ""}</div>
          <div class="date-range">${exp.startDate || ""} - ${
            exp.endDate || "Present"
          }</div>
          ${
            exp.description
              ? `<div class="description">${exp.description}</div>`
              : ""
          }
        </div>
      `
        )
        .join("")}
    </div>
  `
      : ""
  }

  ${
    resume.educations &&
    Array.isArray(resume.educations) &&
    resume.educations.length > 0
      ? `
    <div class="section">
      <div class="section-title">Education</div>
      ${resume.educations
        .map(
          (edu: any) => `
        <div class="education-item">
          <div class="institution-name">${edu.school || edu.institution || ""}</div>
          <div class="job-role">${edu.degree || ""} ${
            edu.field ? `in ${edu.field}` : ""
          }</div>
          <div class="date-range">${edu.startDate || ""} - ${
            edu.current ? "Present" : edu.endDate || "Present"
          }</div>
        </div>
      `
        )
        .join("")}
    </div>
  `
      : ""
  }

  ${
    resume.skills && Array.isArray(resume.skills) && resume.skills.length > 0
      ? `
    <div class="section">
      <div class="section-title">Skills</div>
      <div class="skills-container">
        ${resume.skills
          .map(
            (skill: any) => `
          <span class="skill-tag">${
            typeof skill === "string" ? skill : skill.name
          }</span>
        `
          )
          .join("")}
      </div>
    </div>
  `
      : ""
  }
</body>
</html>
  `;
}

// Generate high-quality thumbnail using Puppeteer and Sharp
export async function generateHighQualityThumbnail(
  resume: ResumeWithTemplate
): Promise<Buffer> {
  // Improved: try Puppeteer unless explicitly disabled.
  // Previously required ENABLE_PUPPETEER=true in dev which forced placeholder.
  // Now we attempt launch and fallback only on error, with helpful logging.
  const disablePuppeteer = process.env.DISABLE_PUPPETEER === 'true';

  if (disablePuppeteer) {
    console.info("Puppeteer disabled via DISABLE_PUPPETEER, using SVG fallback");
    return generateFallbackThumbnail(resume);
  }

  let browser: any = null;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });

    const page = await browser.newPage();
    await page.setViewport({
      width: 794,
      height: 1123,
      deviceScaleFactor: 2,
    });

    const html = generateResumeHTML(resume);
    await page.setContent(html, { waitUntil: "networkidle0" });

    const screenshot = await page.screenshot({
      type: "png",
      fullPage: false,
    });

    await browser.close();
    browser = null;

    const thumbnail = await sharp(screenshot)
      .resize(400, 566, {
        fit: "cover",
        position: "top",
      })
      .png({ quality: 80 })
      .toBuffer();

    return thumbnail;
  } catch (error) {
    if (browser) {
      try {
        await browser.close();
      } catch {}
    }
    // Log warning in all envs to help debugging – previously silent in dev
    console.warn("Puppeteer thumbnail failed, using SVG fallback. Hint: run `pnpm exec puppeteer browsers install chrome` or set ENABLE_PUPPETEER=true:", error instanceof Error ? error.message : error);
    // Fallback to simple SVG
    return generateFallbackThumbnail(resume);
  }
}

function generateFallbackThumbnail(resume: ResumeWithTemplate): Buffer {
  // For full compatibility with Next.js Image (which blocks SVG by default),
  // we generate a simple SVG string but return it as buffer.
  // The file-upload-service will detect SVG and save as .svg, and the UI uses unoptimized prop.
  // If you want PNG always, you could use sharp to rasterize, but that adds overhead.
  // Returning SVG is faster and works with unoptimized flag.
  const name = (resume.fullName || "Resume").slice(0, 30);
  const initial = name.charAt(0).toUpperCase() || "R";
  const color = resume.colorTheme || "#2563eb";
  const svg = `<svg width="400" height="566" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="566" fill="#ffffff"/>
    <rect width="400" height="120" fill="${color}"/>
    <circle cx="200" cy="110" r="40" fill="white"/>
    <text x="200" y="125" font-family="Arial" font-size="32" font-weight="700" fill="${color}" text-anchor="middle">${initial}</text>
    <text x="200" y="180" font-family="Arial" font-size="18" font-weight="600" fill="#1e293b" text-anchor="middle">${name}</text>
    <rect x="30" y="240" width="340" height="10" fill="#f1f5f9" rx="4"/>
    <rect x="30" y="260" width="340" height="10" fill="#f1f5f9" rx="4"/>
    <rect x="30" y="280" width="200" height="10" fill="#f1f5f9" rx="4"/>
  </svg>`;
  return Buffer.from(svg);
}

// Backward-compatible alias - returns Buffer (used by file-upload-service path)
export async function generateResumeThumbnail(
  resume: ResumeWithTemplate
): Promise<Buffer> {
  return generateHighQualityThumbnail(resume);
}
