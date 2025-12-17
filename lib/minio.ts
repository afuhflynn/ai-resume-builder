import { Client } from "minio";

// Initialize MinIO client
const minioClient = new Client({
  endPoint: process.env.MINIO_ENDPOINT || "localhost",
  port: parseInt(process.env.MINIO_PORT || "9000"),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY || "minioadmin",
  secretKey: process.env.MINIO_SECRET_KEY || "minioadmin",
});

const BUCKET_NAME = process.env.MINIO_BUCKET_NAME || "resumes";

/**
 * Initialize MinIO bucket if it doesn't exist
 */
export async function initializeBucket() {
  try {
    const exists = await minioClient.bucketExists(BUCKET_NAME);
    if (!exists) {
      await minioClient.makeBucket(BUCKET_NAME, "us-east-1");
      console.log(`Bucket ${BUCKET_NAME} created successfully`);

      // Set bucket policy to allow public read access for thumbnails
      const policy = {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { AWS: ["*"] },
            Action: ["s3:GetObject"],
            Resource: [`arn:aws:s3:::${BUCKET_NAME}/thumbnails/*`],
          },
        ],
      };

      await minioClient.setBucketPolicy(BUCKET_NAME, JSON.stringify(policy));
    }
  } catch (error) {
    console.error("Error initializing MinIO bucket:", error);
    throw error;
  }
}

/**
 * Upload a file to MinIO
 */
export async function uploadToMinio(
  buffer: Buffer,
  fileName: string,
  contentType: string,
  folder: string = "thumbnails"
): Promise<string> {
  try {
    await initializeBucket();

    const objectName = `${folder}/${fileName}`;

    await minioClient.putObject(
      BUCKET_NAME,
      objectName,
      buffer,
      buffer.length,
      {
        "Content-Type": contentType,
      }
    );

    // Generate public URL
    const url = `${
      process.env.MINIO_PUBLIC_URL ||
      `http://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}`
    }/${BUCKET_NAME}/${objectName}`;

    return url;
  } catch (error) {
    console.error("Error uploading to MinIO:", error);
    throw error;
  }
}

/**
 * Delete a file from MinIO
 */
export async function deleteFromMinio(objectName: string): Promise<void> {
  try {
    await minioClient.removeObject(BUCKET_NAME, objectName);
  } catch (error) {
    console.error("Error deleting from MinIO:", error);
    throw error;
  }
}

/**
 * Get a presigned URL for temporary access
 */
export async function getPresignedUrl(
  objectName: string,
  expirySeconds: number = 3600
): Promise<string> {
  try {
    const url = await minioClient.presignedGetObject(
      BUCKET_NAME,
      objectName,
      expirySeconds
    );
    return url;
  } catch (error) {
    console.error("Error generating presigned URL:", error);
    throw error;
  }
}

/**
 * List objects in a folder
 */
export async function listObjects(prefix: string = ""): Promise<string[]> {
  try {
    const objectsList: string[] = [];
    const stream = minioClient.listObjects(BUCKET_NAME, prefix, true);

    return new Promise((resolve, reject) => {
      stream.on("data", (obj) => {
        if (obj.name) {
          objectsList.push(obj.name);
        }
      });

      stream.on("error", (err) => {
        reject(err);
      });

      stream.on("end", () => {
        resolve(objectsList);
      });
    });
  } catch (error) {
    console.error("Error listing objects:", error);
    throw error;
  }
}

/**
 * Extract object name from MinIO URL
 */
export function extractObjectName(url: string): string | null {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split("/");
    // Remove bucket name and get the rest
    return pathParts.slice(2).join("/");
  } catch {
    return null;
  }
}

export { minioClient, BUCKET_NAME };
