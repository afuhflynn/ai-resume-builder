"use client";

import posthog from "posthog-js";

export type ResumeActionEvent =
  | { name: "resume_created"; props?: Record<string, unknown> }
  | { name: "resume_saved"; props?: Record<string, unknown> }
  | { name: "resume_deleted"; props?: Record<string, unknown> }
  | { name: "resume_duplicated"; props?: Record<string, unknown> }
  | { name: "resume_pdf_downloaded"; props?: Record<string, unknown> }
  | { name: "resume_viewed_pdf"; props?: Record<string, unknown> }
  | { name: "template_selected"; props?: Record<string, unknown> };

/**
 * Fire a tracked event when PostHog is available (client-side only).
 * Never throws – analytics must never block the product.
 */
export function trackEvent(
  name: string,
  props?: Record<string, unknown>
): void {
  try {
    if (typeof window === "undefined") return;
    posthog.capture(name, props);
  } catch (e) {
    console.warn("PostHog capture failed:", e);
  }
}

/** Convenience wrapper typed against known product events. */
export function trackResumeAction(event: ResumeActionEvent): void {
  trackEvent(event.name, event.props);
}