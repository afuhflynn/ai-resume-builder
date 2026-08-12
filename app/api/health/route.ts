import { NextResponse } from "next/server";
import { headers } from "next/headers";

export async function GET() {
  await headers();
  const uptime = process.uptime();
  const memoryUsage = process.memoryUsage();

  const healthData = {
    uptime,
    memoryUsage,
  };

  return NextResponse.json(healthData);
}
