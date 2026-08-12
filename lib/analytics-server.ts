import { PostHog } from "posthog-node";

let client: PostHog | null = null;

function getClient(): PostHog | null {
  if (!client) {
    const key = process.env.POSTHOG_API_KEY;
    if (!key || key === "dummy-posthog-key" || key.startsWith("phc_") === false) {
      return null;
    }
    client = new PostHog(key, {
      host: process.env.POSTHOG_HOST || "https://app.posthog.com",
    });
  }
  return client;
}

/**
 * Fire a tracked event server-side (respects POSTHOG_API_KEY).
 * Never throws – analytics must never break the product.
 */
export function trackServerEvent(
  distinctId: string,
  event: string,
  properties?: Record<string, unknown>
): void {
  try {
    const ph = getClient();
    if (!ph) return;
    ph.capture({ distinctId, event, properties });
  } catch (e) {
    console.warn("PostHog server capture failed:", e);
  }
}