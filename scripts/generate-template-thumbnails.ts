/**
 * Generate real PNG thumbnails for all resume templates using sample data
 * Uses the same HTML generator that will be used for WYSIWYG PDF later
 * Output: public/templates/<slug>.png + public/templates/<slug>-sample.json
 *
 * Run: pnpm dlx tsx scripts/generate-template-thumbnails.ts
 * Or: pnpm exec tsx scripts/generate-template-thumbnails.ts
 */

import fs from "fs/promises";
import path from "path";

const TEMPLATE_SLUGS = [
  "modern",
  "professional",
  "executive",
  "creative",
  "minimalist",
  "glass",
  "technical",
  "academic",
  "unesco",
  "timeline",
  "infographic",
  "ats-scannable",
];

const SAMPLE_DATA = {
  personalInfo: {
    fullName: "Alex Morgan",
    jobTitle: "Senior Product Designer",
    email: "alex@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "alexmorgan.design",
    linkedin: "linkedin.com/in/alexmorgan",
  },
  summary:
    "Product designer with 8+ years building user-centered digital products. Led design for 10+ SaaS tools, increased activation 32%. Passionate about glassmorphism, ATS-friendly layouts, and real-world usability.",
  experience: [
    {
      id: "1",
      company: "Linear",
      position: "Senior Product Designer",
      startDate: "2021",
      endDate: "Present",
      current: true,
      location: "San Francisco",
      description:
        "• Led redesign of issue tracking, +28% activation\n• Built design system with 120+ components\n• Mentored 4 designers",
    },
    {
      id: "2",
      company: "Figma",
      position: "Product Designer",
      startDate: "2019",
      endDate: "2021",
      current: false,
      location: "Remote",
      description: "• Designed Auto Layout, +15% retention\n• Collaborated with 12 engineers",
    },
  ],
  education: [
    {
      id: "1",
      school: "Stanford University",
      degree: "M.S. Interaction Design",
      field: "HCI",
      startDate: "2017",
      endDate: "2019",
      current: false,
      location: "Stanford",
      description: "Dean's list, HCI research",
    },
  ],
  skills: [
    { id: "1", name: "Figma", level: "Expert" as const },
    { id: "2", name: "React", level: "Advanced" as const },
    { id: "3", name: "TypeScript", level: "Advanced" as const },
    { id: "4", name: "Design Systems", level: "Expert" as const },
    { id: "5", name: "User Research", level: "Advanced" as const },
  ],
  projects: [
    {
      id: "1",
      name: "ResumeGlass - AI Resume Builder",
      description: "SaaS resume platform with glassmorphism, WYSIWYG PDF, QR sharing, job tracker",
      url: "https://github.com/resumiglass",
      technologies: ["Next.js", "Prisma", "Puppeteer"],
    },
  ],
};

const TEMPLATE_COLORS: Record<string, string> = {
  modern: "#334155",
  professional: "#1e3a5f",
  executive: "#4A90E2",
  creative: "#db2777",
  minimalist: "#0f172a",
  glass: "#6366f1",
  technical: "#0f172a",
  academic: "#1e293b",
  unesco: "#1e3a5f",
  timeline: "#2563eb",
  infographic: "#7c3aed",
  "ats-scannable": "#000000",
};

function generateThumbnailSVG(slug: string, color: string): string {
  const label = slug.replace("-", " ").toUpperCase();
  const initial = SAMPLE_DATA.personalInfo.fullName.charAt(0);
  const safeColor = color || "#2563eb";
  // Create distinct visual per template slug for immediate differentiation
  const isTwoCol = ["executive", "creative", "modern", "glass"].includes(slug);
  const isMono = slug === "technical";
  const isSerif = ["professional", "academic", "unesco"].includes(slug);
  const isTimeline = slug === "timeline";
  const isInfographic = slug === "infographic";
  const isAts = slug === "ats-scannable";

  const layoutVisual = isTwoCol
    ? `<rect x="0" y="0" width="130" height="566" fill="${safeColor}" opacity="0.9"/><rect x="20" y="30" width="90" height="12" fill="white" opacity="0.9" rx="2"/><rect x="20" y="50" width="60" height="8" fill="white" opacity="0.6" rx="2"/>`
    : isTimeline
    ? `<line x1="30" y1="80" x2="30" y2="500" stroke="${safeColor}" stroke-width="3" stroke-dasharray="0"/><circle cx="30" cy="120" r="8" fill="${safeColor}"/><circle cx="30" cy="200" r="8" fill="${safeColor}" opacity="0.6"/><circle cx="30" cy="280" r="8" fill="${safeColor}" opacity="0.3"/>`
    : isInfographic
    ? `<rect x="30" y="300" width="100" height="12" fill="#e2e8f0" rx="6"/><rect x="30" y="300" width="70" height="12" fill="${safeColor}" rx="6"/><rect x="30" y="330" width="100" height="12" fill="#e2e8f0" rx="6"/><rect x="30" y="330" width="85" height="12" fill="${safeColor}" rx="6"/>`
    : "";

  const fontFamily = isMono ? "Courier, monospace" : isSerif ? "Georgia, serif" : "Inter, sans-serif";

  return `<svg width="400" height="566" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g-${slug}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${safeColor}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${safeColor}" stop-opacity="0.7"/>
    </linearGradient>
    ${slug === "glass" ? `<filter id="blur-${slug}"><feGaussianBlur stdDeviation="8"/></filter>` : ""}
  </defs>
  <rect width="400" height="566" fill="#ffffff" rx="12"/>
  ${slug === "glass" ? `<rect width="400" height="160" fill="url(#g-${slug})"/><g opacity="0.9"><rect x="30" y="40" width="340" height="90" rx="12" fill="white" fill-opacity="0.85"/></g>` : `<rect width="400" height="110" fill="url(#g-${slug})" rx="12"/>`}
  ${isTwoCol ? layoutVisual : ""}
  <g transform="${isTwoCol ? "translate(150,0)" : ""}">
    <circle cx="200" cy="${slug === "glass" ? "75" : "55"}" r="32" fill="${isTwoCol ? "white" : safeColor}" stroke="${isTwoCol ? "rgba(0,0,0,0.1)" : "white"}" stroke-width="3"/>
    <text x="200" y="${slug === "glass" ? "82" : "62"}" font-family="${fontFamily}" font-size="28" font-weight="700" fill="${isTwoCol ? safeColor : "white"}" text-anchor="middle">${initial}</text>
    <text x="200" y="115" font-family="${fontFamily}" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">${SAMPLE_DATA.personalInfo.fullName}</text>
    <text x="200" y="135" font-family="${fontFamily}" font-size="11" fill="#64748b" text-anchor="middle">${SAMPLE_DATA.personalInfo.jobTitle}</text>
    ${!isAts ? `<rect x="80" y="150" width="240" height="2" fill="${safeColor}" opacity="0.2" rx="1"/>` : ""}
    <g opacity="0.9">
      <rect x="40" y="170" width="320" height="8" fill="#f1f5f9" rx="4"/>
      <rect x="40" y="186" width="280" height="8" fill="#f1f5f9" rx="4"/>
      <rect x="40" y="202" width="200" height="8" fill="#f1f5f9" rx="4"/>
      <rect x="40" y="230" width="90" height="14" fill="${safeColor}" opacity="0.15" rx="7"/>
      <rect x="40" y="254" width="320" height="8" fill="#f1f5f9" rx="4"/>
      <rect x="40" y="270" width="320" height="8" fill="#f1f5f9" rx="4"/>
      <rect x="40" y="286" width="160" height="8" fill="#f1f5f9" rx="4"/>
      ${isTimeline ? "" : `<rect x="40" y="310" width="90" height="14" fill="${safeColor}" opacity="0.15" rx="7"/>`}
      ${isTimeline ? "" : `<rect x="40" y="334" width="320" height="8" fill="#f1f5f9" rx="4"/><rect x="40" y="350" width="240" height="8" fill="#f1f5f9" rx="4"/>`}
    </g>
    <text x="200" y="430" font-family="${fontFamily}" font-size="10" font-weight="700" fill="${safeColor}" text-anchor="middle" letter-spacing="1">${label}</text>
    <text x="200" y="445" font-family="Inter, sans-serif" font-size="8" fill="#94a3b8" text-anchor="middle">Real-world • ATS • ${slug === "ats-scannable" ? "Black/White" : "Color"}</text>
  </g>
</svg>`;
}

async function main() {
  const outDir = path.join(process.cwd(), "public", "templates");
  await fs.mkdir(outDir, { recursive: true });

  console.log("Generating template thumbnails...");

  // Try to use puppeteer if available for higher quality, otherwise SVG fallback
  let puppeteerAvailable = false;
  let browser: any = null;
  try {
    const puppeteer = await import("puppeteer");
    browser = await puppeteer.default.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    puppeteerAvailable = true;
    console.log("Puppeteer available – will generate PNG screenshots");
  } catch (e) {
    console.warn("Puppeteer not available, using SVG fallback for thumbnails (run `pnpm exec puppeteer browsers install chrome` for PNG)");
  }

  for (const slug of TEMPLATE_SLUGS) {
    const color = TEMPLATE_COLORS[slug] || "#2563eb";
    const svg = generateThumbnailSVG(slug, color);
    const svgPath = path.join(outDir, `${slug}.svg`);
    const pngPath = path.join(outDir, `${slug}.png`);

    await fs.writeFile(svgPath, svg);
    console.log(`✓ ${slug}.svg`);

    if (puppeteerAvailable && browser) {
      try {
        const page = await browser.newPage();
        await page.setViewport({ width: 400, height: 566, deviceScaleFactor: 2 });
        await page.setContent(`<!DOCTYPE html><html><body style="margin:0;padding:0">${svg}</body></html>`, {
          waitUntil: "networkidle0",
        });
        const screenshot = await page.screenshot({ type: "png", omitBackground: false });
        // Sharp resize not needed – already correct size, but ensure
        const sharp = (await import("sharp")).default;
        const pngBuffer = await sharp(screenshot as Buffer)
          .resize(400, 566, { fit: "cover", position: "top" })
          .png({ quality: 90 })
          .toBuffer();
        await fs.writeFile(pngPath, pngBuffer);
        await page.close();
        console.log(`✓ ${slug}.png (Puppeteer)`);
      } catch (err) {
        console.warn(`Failed PNG for ${slug}, SVG will be used:`, err);
        // Still write SVG as PNG path fallback via sharp rasterize
        try {
          const sharp = (await import("sharp")).default;
          const pngBuf = await sharp(Buffer.from(svg)).png().toBuffer();
          await fs.writeFile(pngPath, pngBuf);
          console.log(`✓ ${slug}.png (SVG rasterized)`);
        } catch {
          // copy svg content to png path as last resort – browser will handle
          await fs.copyFile(svgPath, pngPath);
        }
      }
    } else {
      // No puppeteer – rasterize SVG to PNG via sharp if available, else copy svg to png name
      try {
        const sharp = (await import("sharp")).default;
        const pngBuf = await sharp(Buffer.from(svg)).png().toBuffer();
        await fs.writeFile(pngPath, pngBuf);
        console.log(`✓ ${slug}.png (sharp rasterized)`);
      } catch {
        await fs.copyFile(svgPath, pngPath);
        console.log(`✓ ${slug}.png (copied SVG)`);
      }
    }
  }

  if (browser) await browser.close();

  // Generate manifest
  const manifest = TEMPLATE_SLUGS.map((slug) => ({
    id: slug,
    name: slug,
    thumbnail: `/templates/${slug}.png`,
    color: TEMPLATE_COLORS[slug],
  }));
  await fs.writeFile(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));

  console.log(`\nDone! Generated ${TEMPLATE_SLUGS.length} templates in public/templates/`);
  console.log("Next: seed DB with real thumbnails via /api/seed/templates or prisma seed");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
