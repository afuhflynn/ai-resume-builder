import { ResumeBuilder } from "@/components/resume/ResumeBuilder";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

async function ResumeEditorContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ResumeBuilder id={id} />;
}

export default async function ResumeBuilderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-full flex items-center justify-center bg-background">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }
    >
      <ResumeEditorContent params={params} />
    </Suspense>
  );
}
