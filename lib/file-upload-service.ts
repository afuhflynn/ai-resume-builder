// lib/resume/file-upload-service.ts
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";
import { prisma } from "@/lib/prisma";

export class FileUploadService {
  private baseUploadPath = join(process.cwd(), "public", "uploads");

  async ensureUploadDirectory() {
    if (!existsSync(this.baseUploadPath)) {
      await mkdir(this.baseUploadPath, { recursive: true });
    }
  }

  async savePDF(
    userId: string,
    resumeId: string,
    pdfBuffer: Buffer
  ): Promise<string> {
    await this.ensureUploadDirectory();

    const filename = `resume-${resumeId}-${Date.now()}.pdf`;
    const filepath = join(this.baseUploadPath, filename);
    const publicPath = `/uploads/${filename}`;

    await writeFile(filepath, pdfBuffer);

    // Save to database
    await prisma.uploadFile.create({
      data: {
        userId,
        resumeId,
        path: publicPath,
        mimeType: "application/pdf",
        size: pdfBuffer.length,
      },
    });

    return publicPath;
  }

  async saveThumbnail(
    userId: string,
    resumeId: string,
    thumbnailBuffer: Buffer
  ): Promise<string> {
    await this.ensureUploadDirectory();

    const filename = `thumbnail-${resumeId}-${Date.now()}.png`;
    const filepath = join(this.baseUploadPath, filename);
    const publicPath = `/uploads/${filename}`;

    await writeFile(filepath, thumbnailBuffer);

    // Save to database
    await prisma.uploadFile.create({
      data: {
        userId,
        resumeId,
        path: publicPath,
        mimeType: "image/png",
        size: thumbnailBuffer.length,
      },
    });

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
