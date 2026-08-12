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
    const { prisma } = await import("@/lib/prisma");
    let templateName = "Resume";
    if (templateId) {
      try {
        const template = await prisma.resumeTemplate.findUnique({
          where: { id: templateId },
          select: { name: true },
        });
        if (template?.name) templateName = template.name;
      } catch {
        // ignore db errors in thumbnail gen
      }
    }

    // Generate a personalized thumbnail
    const thumbnailBuffer = await generateSimpleThumbnail(
      templateName,
      resumeData?.personalInfo?.fullName || "Your Name",
      resumeData?.personalInfo?.jobTitle || ""
    );

    // Detect actual mime from buffer (SVG vs PNG)
    const head = thumbnailBuffer.slice(0, 200).toString().toLowerCase();
    const isSvg = head.includes("<svg");
    const mime = isSvg ? "image/svg+xml" : "image/png";
    const ext = isSvg ? "svg" : "png";
    const fileName = `${resumeId}-${Date.now()}.${ext}`;
    try {
      const thumbnailUrl = await uploadToMinio(
        thumbnailBuffer,
        fileName,
        mime,
        "thumbnails"
      );
      return thumbnailUrl;
    } catch (minioError) {
      console.warn("MinIO upload failed, returning placeholder but will retry later:", minioError);
      // Return placeholder but allow regeneration later (see shouldRegenerateThumbnail)
      return "/place-holder.png";
    }
  } catch (error) {
    console.error("Error generating thumbnail:", error);
    return "/place-holder.png";
  }
}

/**
 * Generate a simple thumbnail using SVG
 */
async function generateSimpleThumbnail(
  templateName: string,
  userName: string,
  jobTitle: string = ""
): Promise<Buffer> {
  const safeUser = (userName || "Your Name").slice(0, 30);
  const safeTemplate = (templateName || "Resume").slice(0, 20);
  const safeJob = (jobTitle || "").slice(0, 30);
  const initial = safeUser.charAt(0).toUpperCase() || "U";

  const svg = `<svg width="400" height="566" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2563eb"/>
          <stop offset="100%" stop-color="#7c3aed"/>
        </linearGradient>
      </defs>
      <rect width="400" height="566" fill="#ffffff" rx="8"/>
      <rect width="400" height="120" fill="url(#g)" rx="8"/>
      <rect y="112" width="400" height="8" fill="url(#g)"/>
      <circle cx="200" cy="110" r="40" fill="white" stroke="#e0e7ff" stroke-width="4"/>
      <text x="200" y="125" font-family="Inter, Arial" font-size="36" font-weight="700" fill="#2563eb" text-anchor="middle">${initial}</text>
      <text x="200" y="180" font-family="Inter, Arial" font-size="20" font-weight="600" fill="#1e293b" text-anchor="middle">${safeUser}</text>
      ${safeJob ? `<text x="200" y="205" font-family="Inter, Arial" font-size="12" fill="#64748b" text-anchor="middle">${safeJob}</text>` : ""}
      <text x="200" y="250" font-family="Inter, Arial" font-size="11" font-weight="600" fill="#94a3b8" text-anchor="middle" letter-spacing="2">${safeTemplate.toUpperCase()}</text>
      <g opacity="0.8">
        <rect x="30" y="280" width="340" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="300" width="340" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="320" width="200" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="360" width="100" height="10" fill="#e0e7ff" rx="5"/>
        <rect x="30" y="380" width="340" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="400" width="340" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="420" width="180" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="460" width="100" height="10" fill="#e0e7ff" rx="5"/>
        <rect x="30" y="480" width="340" height="8" fill="#f1f5f9" rx="4"/>
        <rect x="30" y="500" width="250" height="8" fill="#f1f5f9" rx="4"/>
      </g>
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

  // Regenerate if using placeholder – placeholder should NOT stick forever
  if (existingThumbnail === "/place-holder.png" || existingThumbnail === "/place-holder.png") {
    return true;
  }

  // No change otherwise
  return false;
}
