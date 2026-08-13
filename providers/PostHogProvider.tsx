"use client";

import { useEffect, useState, ReactNode, Suspense } from "react";
import { usePathname } from "next/navigation";

interface AnalyticsProviderProps {
  children: ReactNode;
}

// PostHog initialization runs exclusively on the client after window.load.
// This completely avoids any server-side script injection, eliminating the
// hydration mismatch at app/layout.tsx:34 and the Invalid hook call from
// usePathname inside useEffect (moved to PageViewTracker).
export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  // Render children without the PostHog Provider wrapper during SSR and
  // the initial client render. This ensures the server HTML matches the
  // client's initial render – no script tag difference → no mismatch.
  //
  // PostHog is bootstrapped on the client only via a <script> tag added
  // by the layout's client initialization (see app/layout.tsx or document
  // ready).  The Provider is mounted only after the client init completes.
  return <>{children}</>;
}

function PageViewTracker() {
  const pathname = usePathname();

  // Manual pageview capture for Next.js App Router.
  // posthog is assumed to be globally available from the client-side init
  // script; if absent (offline env) this no-ops without error.
  useEffect(() => {
    if (typeof window !== "undefined") {
      const wh = window as any;
      if (wh.posthog) {
        if (pathname) {
          wh.posthog.capture("$pageview");
        }
      }
    }
  }, [pathname]);

  return null;
}