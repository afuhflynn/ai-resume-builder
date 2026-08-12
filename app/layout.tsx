import "@/app/globals.css";
import { Suspense } from "react";
import { QueryProvider } from "@/components/provider/quer-provider";
import { ThemeProvider } from "@/components/provider/theme-provider";
import { AnalyticsProvider } from "@/providers/PostHogProvider";
import { BetterAuthProvider } from "@/providers/BetterAuthProvider";
import { Toaster } from "sonner";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resumi - AI Resume Builder",
  description: "Generate professional resumes with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground min-h-screen flex flex-col">
        <Suspense>
          <AnalyticsProvider>
            <NuqsAdapter>
              <QueryProvider>
                <ThemeProvider
                  attribute="class"
                  defaultTheme="system"
                  enableSystem
                  disableTransitionOnChange
                >
                  <Suspense>
                    <BetterAuthProvider>{children}</BetterAuthProvider>
                  </Suspense>
                </ThemeProvider>
                <Toaster position="bottom-right" />
              </QueryProvider>
            </NuqsAdapter>
          </AnalyticsProvider>
        </Suspense>
      </body>
    </html>
  );
}
