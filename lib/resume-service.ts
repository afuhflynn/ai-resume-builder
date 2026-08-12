import { FileUploadService } from "./file-upload-service";
import { prisma } from "./prisma";
import { generateResumePDFWYSIWYG, generateResumeThumbnailWYSIWYG } from "./resume-pdf-service";
import { Resume, Prisma } from "@prisma/client";

const fileUploadService = new FileUploadService();

export class ResumeService {
  /**
   * Generate PDF and thumbnail for a resume
   */
  async generateAssets(resumeId: string) {
    // Fetch resume with template
    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
      include: { template: true },
    });

    if (!resume) {
      throw new Error("Resume not found");
    }

    try {
      // Generate WYSIWYG PDF + thumbnail from same HTML (true pixel-perfect)
      const pdfBuffer = await generateResumePDFWYSIWYG(resume);
      const pdfPath = await fileUploadService.savePDF(
        resume.userId,
        resume.id,
        pdfBuffer
      );

      // Thumbnail from same source
      const thumbnailBuffer = await generateResumeThumbnailWYSIWYG(resume);
      const thumbnailPath = await fileUploadService.saveThumbnail(
        resume.userId,
        resume.id,
        thumbnailBuffer
      );

      // Update resume with thumbnail URL
      await prisma.resume.update({
        where: { id: resumeId },
        data: { thumbnailUrl: thumbnailPath },
      });

      return {
        pdfPath,
        thumbnailPath,
      };
    } catch (error) {
      console.error("Error generating resume assets:", error);
      throw error;
    }
  }

  /**
   * Create a new resume and generate assets
   */
  async createResume(data: Prisma.ResumeCreateInput) {
    const resume = await prisma.resume.create({
      data,
      include: { template: true },
    });

    // Generate assets asynchronously (don't block the response)
    this.generateAssets(resume.id).catch((error) => {
      console.error(
        `Failed to generate assets for resume ${resume.id}:`,
        error
      );
    });

    return resume;
  }

  /**
   * Update a resume and regenerate assets
   */
  async updateResume(resumeId: string, data: Prisma.ResumeUpdateInput) {
    const resume = await prisma.resume.update({
      where: { id: resumeId },
      data: {
        ...data,
        updatedAt: new Date(),
      },
      include: { template: true },
    });

    // Regenerate assets asynchronously
    this.generateAssets(resume.id).catch((error) => {
      console.error(
        `Failed to regenerate assets for resume ${resume.id}:`,
        error
      );
    });

    return resume;
  }

  /**
   * Get resume with all related data
   */
  async getResume(resumeId: string) {
    return prisma.resume.findUnique({
      where: { id: resumeId },
      include: {
        template: true,
        uploadFiles: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  /**
   * Delete a resume and its assets
   */
  async deleteResume(resumeId: string) {
    // Files will be deleted via cascade (onDelete: Cascade)
    return prisma.resume.delete({
      where: { id: resumeId },
    });
  }
}

export const resumeService = new ResumeService();
