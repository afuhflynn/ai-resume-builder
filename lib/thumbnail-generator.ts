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
          <div class="institution-name">${edu.institution || ""}</div>
          <div class="job-role">${edu.degree || ""} ${
            edu.field ? `in ${edu.field}` : ""
          }</div>
          <div class="date-range">${edu.startDate || ""} - ${
            edu.endDate || "Present"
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

// Generate thumbnail using Puppeteer and Sharp
export async function generateResumeThumbnail(
  resume: ResumeWithTemplate
): Promise<Buffer> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();

    // Set viewport to A4 dimensions
    await page.setViewport({
      width: 794,
      height: 1123,
      deviceScaleFactor: 2, // Higher quality
    });

    // Load the resume HTML
    const html = generateResumeHTML(resume);
    await page.setContent(html, { waitUntil: "networkidle0" });

    // Take screenshot
    const screenshot = await page.screenshot({
      type: "png",
      fullPage: false,
    });

    await browser.close();

    // Resize to thumbnail size using Sharp
    const thumbnail = await sharp(screenshot)
      .resize(400, 566, {
        // Maintain A4 aspect ratio
        fit: "cover",
        position: "top",
      })
      .png({ quality: 80 })
      .toBuffer();

    return thumbnail;
  } catch (error) {
    await browser.close();
    throw error;
  }
}
