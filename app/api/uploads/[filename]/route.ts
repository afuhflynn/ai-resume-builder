import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { tmpdir } from "os";
import { existsSync } from "fs";

/**
 * Fallback serving of uploads when file was saved to tmpdir/resumi-uploads
 * Primary path is public/uploads which Next.js serves statically as /uploads/*
 * This route handles tmp fallback for resilience.
 */

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;

  // Security: prevent path traversal
  if (!filename || filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  const publicPath = join(process.cwd(), "public", "uploads", filename);
  const tmpPath = join(tmpdir(), "resumi-uploads", filename);

  let filePath: string | null = null;

  if (existsSync(publicPath)) {
    filePath = publicPath;
  } else if (existsSync(tmpPath)) {
    filePath = tmpPath;
  }

  if (!filePath) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  try {
    const buffer = await readFile(filePath);
    const ext = filename.split(".").pop()?.toLowerCase();
    const mime =
      ext === "pdf"
        ? "application/pdf"
        : ext === "svg"
        ? "image/svg+xml"
        : ext === "png"
        ? "image/png"
        : ext === "jpg" || ext === "jpeg"
        ? "image/jpeg"
        : "application/octet-stream";

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": mime,
        "Cache-Control": "private, max-age=3600",
        "Content-Length": String(buffer.length),
      },
    });
  } catch (e) {
    console.error("Error reading upload:", e);
    return NextResponse.json({ error: "Failed to read file" }, { status: 500 });
  }
}
