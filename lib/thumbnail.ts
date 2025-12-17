import { uploadToMinio, deleteFromMinio, extractObjectName } from "./minio";

/**
 * Generate a thumbnail for a resume by rendering it and taking a screenshot
 *
 * @param resumeId - The ID of the resume
 * @param templateId - The template ID being used
 * @param resumeData - The resume data to render (optional, for immediate generation)
 * @returns The public URL of the generated thumbnail
 */
export async function generateResumeThumbnail(
  resumeId: string,
  templateId: string | null,
  resumeData?: any
): Promise<string> {
  try {
    // For now, use a simpler approach: generate a canvas-based thumbnail
    // In production with Puppeteer, you would:
    // 1. Launch browser
    // 2. Navigate to resume preview page
    // 3. Take screenshot
    // 4. Upload to MinIO

    // Placeholder: Use template thumbnail or generate a simple image
    if (templateId) {
      const { prisma } = await import("@/lib/prisma");
      const template = await prisma.resumeTemplate.findUnique({
        where: { id: templateId },
        select: { thumbnail: true, name: true },
      });

      if (template?.thumbnail && !template.thumbnail.includes("place-holder")) {
        // Use template thumbnail as base
        return template.thumbnail;
      }

      // Generate a simple thumbnail with template name
      const thumbnailBuffer = await generateSimpleThumbnail(
        template?.name || "Resume",
        resumeData?.personalInfo?.fullName || "Your Name"
      );

      const fileName = `${resumeId}-${Date.now()}.png`;
      const thumbnailUrl = await uploadToMinio(
        thumbnailBuffer,
        fileName,
        "image/png",
        "thumbnails"
      );

      return thumbnailUrl;
    }

    // Fallback to placeholder
    return "/place-holder.png";
  } catch (error) {
    console.error("Error generating thumbnail:", error);
    return "/place-holder.png";
  }
}

/**
 * Generate a simple thumbnail using SVG
 * This is a basic implementation - replace with Puppeteer for production
 */
async function generateSimpleThumbnail(
  templateName: string,
  userName: string
): Promise<Buffer> {
  // This is a minimal SVG-based thumbnail
  const svg = `<svg width="300" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#f8f9fa"/>
      <rect width="300" height="80" fill="#2563eb"/>
      <text x="150" y="50" font-family="Arial" font-size="20" fill="white" text-anchor="middle">${userName}</text>
      <text x="150" y="200" font-family="Arial" font-size="14" fill="#64748b" text-anchor="middle">Template: ${templateName}</text>
      <rect x="30" y="240" width="240" height="10" fill="#e2e8f0" rx="5"/>
      <rect x="30" y="270" width="240" height="10" fill="#e2e8f0" rx="5"/>
      <rect x="30" y="300" width="180" height="10" fill="#e2e8f0" rx="5"/>
    </svg>`;

  return Buffer.from(svg);
}

/**
 * Delete old thumbnail when generating a new one
 */
export async function deleteOldThumbnail(
  thumbnailUrl: string | null
): Promise<void> {
  if (!thumbnailUrl || thumbnailUrl === "/place-holder.png") {
    return;
  }

  try {
    const objectName = extractObjectName(thumbnailUrl);
    if (objectName) {
      await deleteFromMinio(objectName);
    }
  } catch (error) {
    console.error("Error deleting old thumbnail:", error);
    // Don't throw - this is cleanup, not critical
  }
}

/**
 * Check if thumbnail needs regeneration
 * Regenerate if:
 * - No thumbnail exists
 * - Template changed
 * - Content significantly changed (optional optimization)
 */
export function shouldRegenerateThumbnail(
  existingThumbnail: string | null,
  oldTemplateId: string | null | undefined,
  newTemplateId: string | null | undefined
): boolean {
  // Always regenerate if no thumbnail
  if (!existingThumbnail) {
    return true;
  }

  // Regenerate if template changed
  if (oldTemplateId !== newTemplateId) {
    return true;
  }

  // Don't regenerate if using placeholder (save resources)
  if (existingThumbnail === "/place-holder.png") {
    return false;
  }

  return false;
}
