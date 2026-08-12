// lib/resume/file-upload-service.ts
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";
import { tmpdir } from "os";
import { prisma } from "@/lib/prisma";

export class FileUploadService {
  private baseUploadPath = join(process.cwd(), "public", "uploads");
  private fallbackPath = join(tmpdir(), "resumi-uploads");

  async ensureUploadDirectory() {
    try {
      if (!existsSync(this.baseUploadPath)) {
        await mkdir(this.baseUploadPath, { recursive: true });
      }
      return this.baseUploadPath;
    } catch (err) {
      console.warn("Failed to create public/uploads, attempting fallback and ensuring public path exists:", err);
      // Try to ensure fallback but still keep public path as primary for URL consistency
      // Create fallback for resilience but return base path so URL /uploads/ still serves if file exists via API fallback route
      try {
        if (!existsSync(this.fallbackPath)) {
          await mkdir(this.fallbackPath, { recursive: true });
        }
        // If public failed, switch base to fallback but publicPath URL will be served via /api/uploads fallback
        if (!existsSync(this.baseUploadPath)) {
          this.baseUploadPath = this.fallbackPath;
        }
        return this.baseUploadPath;
      } catch (fallbackErr) {
        console.error("Failed to create fallback upload dir:", fallbackErr);
        throw fallbackErr;
      }
    }
  }

  private detectMime(buffer: Buffer, fallback: string): string {
    // If buffer is SVG (starts with <svg), return image/svg+xml even if .png extension
    const head = buffer.slice(0, 200).toString().toLowerCase();
    if (head.includes("<svg")) return "image/svg+xml";
    return fallback;
  }

  async savePDF(
    userId: string,
    resumeId: string,
    pdfBuffer: Buffer
  ): Promise<string> {
    const uploadDir = await this.ensureUploadDirectory();

    const filename = `resume-${resumeId}-${Date.now()}.pdf`;
    const filepath = join(uploadDir, filename);
    const publicPath = `/uploads/${filename}`;

    await writeFile(filepath, pdfBuffer);

    // Save to database - resilient, don't fail whole flow if DB insert fails
    try {
      await prisma.uploadFile.create({
        data: {
          userId,
          resumeId,
          path: publicPath,
          mimeType: "application/pdf",
          size: pdfBuffer.length,
        },
      });
    } catch (dbErr) {
      console.error("Failed to save UploadFile record for PDF:", dbErr);
      // Still return path even if DB fails - file is saved
    }

    return publicPath;
  }

  async saveThumbnail(
    userId: string,
    resumeId: string,
    thumbnailBuffer: Buffer
  ): Promise<string> {
    const uploadDir = await this.ensureUploadDirectory();

    const mimeType = this.detectMime(thumbnailBuffer, "image/png");
    const ext = mimeType === "image/svg+xml" ? "svg" : "png";
    const filename = `thumbnail-${resumeId}-${Date.now()}.${ext}`;
    const filepath = join(uploadDir, filename);
    const publicPath = `/uploads/${filename}`;

    await writeFile(filepath, thumbnailBuffer);

    try {
      await prisma.uploadFile.create({
        data: {
          userId,
          resumeId,
          path: publicPath,
          mimeType,
          size: thumbnailBuffer.length,
        },
      });
    } catch (dbErr) {
      console.error("Failed to save UploadFile record for thumbnail:", dbErr);
    }

    return publicPath;
  }

  // Alternative: Use cloud storage (S3, Cloudinary, etc.)
  async saveToCloud(
    buffer: Buffer,
    filename: string,
    mimeType: string
  ): Promise<string> {
    // Example with S3 (you'll need to install @aws-sdk/client-s3)
    /*
    const s3Client = new S3Client({ region: process.env.AWS_REGION });
    const command = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET,
      Key: filename,
      Body: buffer,
      ContentType: mimeType,
    });
    await s3Client.send(command);
    return `https://${process.env.S3_BUCKET}.s3.amazonaws.com/${filename}`;
    */

    // For now, return local path
    throw new Error("Cloud storage not implemented");
  }
}
