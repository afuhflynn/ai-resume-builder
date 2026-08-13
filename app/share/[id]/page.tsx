import { prisma } from "@/lib/prisma";
import { generateResumeHTMLFull } from "@/lib/resume-html-generator";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { connection } from "next/server";
import { Download, Eye, Share2, ArrowLeft } from "lucide-react";
import { trackServerEvent } from "@/lib/analytics-server";

export default async function PublicSharePage({ params }: { params: Promise<{ id: string }> }) {
  // Opt into dynamic rendering (per-request view tracking) – Next 16 cacheComponents
  await connection();
  const { id } = await params;

  const resume = await prisma.resume.findUnique({
    where: { id },
    include: { template: true },
  });

  if (!resume || !resume.isPublic) {
    return notFound();
  }

  // Increment viewCount – tracked and saved well per Q4
  try {
    await prisma.resume.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
  } catch (e) {
    console.warn("Failed to increment viewCount:", e);
  }

  // Track public resume view (server-side, respects POSTHOG_API_KEY)
  trackServerEvent(resume.userId || "anonymous", "resume_viewed_public", {
    resumeId: id,
    templateId: resume.templateId,
  });

  // Generate HTML for WYSIWYG display – same source as PDF
  const html = generateResumeHTMLFull(resume as any, resume.templateId, (resume as any).designConfig);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Public header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-1">
              <ArrowLeft className="h-4 w-4" /> Resumi
            </Button>
          </Link>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <div className="hidden sm:block">
            <div className="text-sm font-semibold">{resume.fullName}&apos;s Resume</div>
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Eye className="h-3 w-3" /> {((resume as any).viewCount || 0) + 1} views • Public link
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href={`/api/resumes/${resume.id}/download`}>
            <Button size="sm" variant="outline" className="gap-1">
              <Download className="h-4 w-4" /> Download PDF
            </Button>
          </a>
          <Button
            size="sm"
            className="gap-1"
            onClick={() => {
              // client side share will be handled via navigator.share if available – for SSR we render button that copies via JS in client component
            }}
          >
            <Share2 className="h-4 w-4" /> Share
          </Button>
        </div>
      </div>

      {/* Resume HTML preview – WYSIWYG via iframe srcDoc for pixel-perfect */}
      <div className="flex justify-center p-4 md:p-8">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden max-w-[794px] w-full border">
          <iframe
            srcDoc={html}
            className="w-full border-0"
            style={{ height: "1123px", minHeight: "100vh" }}
            title="Resume Preview"
            sandbox="allow-same-origin"
          />
        </div>
      </div>

      <div className="text-center py-8 text-xs text-muted-foreground">
        Built with Resumi – AI Resume Builder • Public sharing with QR & view tracking • {resume.title}
      </div>

      {/* Structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Resume",
            name: `${resume.fullName} Resume`,
            author: { "@type": "Person", name: resume.fullName },
            description: resume.professionalSummary,
            url: `/share/${resume.id}`,
          }),
        }}
      />
    </div>
  );
}
