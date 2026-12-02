"use client";

type AnalyticsPayload = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversionEvent(event: string, payload: AnalyticsPayload = {}) {
  if (typeof window === "undefined") return;

  const cleanedPayload = Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined),
  );

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event,
    ...cleanedPayload,
  });

  // gtag.js ignores plain dataLayer objects, so send the event to GA4 directly too.
  // transport_type "beacon" lets the hit survive navigating away to tel: or the booking page.
  window.gtag?.("event", event, { ...cleanedPayload, transport_type: "beacon" });
}
