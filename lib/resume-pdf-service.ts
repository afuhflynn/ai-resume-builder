/**
 * WYSIWYG PDF Service – True pixel-perfect PDF via Puppeteer HTML rendering
 * Uses same HTML as thumbnails for consistency (resume-html-generator.ts)
 * Replaces @react-pdf/renderer which diverged from web preview
 */

import { generateResumeHTMLFull, getTemplateSlug, DesignConfig } from "./resume-html-generator";
import { Resume, ResumeTemplate } from "@prisma/client";

interface ResumeWithTemplate extends Resume {
  template?: ResumeTemplate | null;
}

// Cache puppeteer browser instance for performance
let cachedBrowser: any = null;

async function getBrowser() {
  if (cachedBrowser) return cachedBrowser;
  const puppeteer = await import("puppeteer");
  cachedBrowser = await puppeteer.default.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });
  return cachedBrowser;
}

export async function closeBrowser() {
  if (cachedBrowser) {
    try {
      await cachedBrowser.close();
    } catch {}
    cachedBrowser = null;
  }
}

export interface PDFOptions {
  slug?: string;
  designConfig?: DesignConfig;
  format?: "A4" | "Letter";
}

/**
 * Generate PDF Buffer from resume – WYSIWYG
 */
export async function generateResumePDFWYSIWYG(
  resume: ResumeWithTemplate,
  options: PDFOptions = {}
): Promise<Buffer> {
  const slug = options.slug || getTemplateSlug(resume.templateId, resume.template?.name);
  const designConfig = options.designConfig || {
    glassEnabled: slug === "glass",
    layout: (resume.template?.designJson as any)?.layout || "single_column",
    accentColor: resume.colorTheme || undefined,
  };

  const html = generateResumeHTMLFull(resume, slug, designConfig);

  try {
    const browser = await getBrowser();
    const page = await browser.newPage();

    // Set content with self-contained HTML (no external network)
    await page.setContent(html, { waitUntil: "networkidle0", timeout: 15000 });

    // Generate PDF A4, print background true for colors, no margins (HTML controls padding)
    const pdfBuffer = await page.pdf({
      format: options.format || "A4",
      printBackground: true,
      margin: { top: "0", bottom: "0", left: "0", right: "0" },
      preferCSSPageSize: true,
    });

    await page.close();

    return Buffer.isBuffer(pdfBuffer) ? pdfBuffer : Buffer.from(pdfBuffer as any);
  } catch (err) {
    console.error("WYSIWYG PDF generation failed, falling back to legacy react-pdf:", err);
    // Fallback to legacy for resilience – import dynamically to avoid bundling issues
    try {
      const { generateResumePDF } = await import("./resume-pdf-generator");
      return await generateResumePDF(resume as any);
    } catch (fallbackErr) {
      console.error("Fallback PDF also failed:", fallbackErr);
      throw err;
    }
  }
}

/**
 * Generate PNG thumbnail from same HTML (for consistency)
 * Used for real-time previews and gallery
 */
export async function generateResumeThumbnailWYSIWYG(
  resume: ResumeWithTemplate,
  options: PDFOptions & { width?: number; height?: number } = {}
): Promise<Buffer> {
  const slug = options.slug || getTemplateSlug(resume.templateId, resume.template?.name);
  const designConfig = options.designConfig || {
    glassEnabled: slug === "glass",
    layout: (resume.template?.designJson as any)?.layout,
    accentColor: resume.colorTheme || undefined,
  };

  const html = generateResumeHTMLFull(resume, slug, designConfig);

  try {
    const browser = await getBrowser();
    const page = await browser.newPage();
    await page.setViewport({
      width: options.width || 794,
      height: options.height || 1123,
      deviceScaleFactor: 2,
    });
    await page.setContent(html, { waitUntil: "networkidle0" });
    const screenshot = await page.screenshot({ type: "png", fullPage: false });
    await page.close();

    // Resize via sharp to 400x566
    const sharp = (await import("sharp")).default;
    const thumb = await sharp(screenshot as Buffer)
      .resize(400, 566, { fit: "cover", position: "top" })
      .png({ quality: 90 })
      .toBuffer();
    return thumb;
  } catch (err) {
    console.warn("WYSIWYG thumbnail failed, using SVG fallback:", err);
    const { generateResumeThumbnail } = await import("./thumbnail-generator");
    // thumbnail-generator returns Buffer (SVG or PNG)
    return await generateResumeThumbnail(resume as any);
  }
}

// For backward compatibility alias
export const generateResumePDF = generateResumePDFWYSIWYG;
export const generateResumeThumbnail = generateResumeThumbnailWYSIWYG;
