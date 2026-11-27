"use client";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

export type ConversionEventName =
  | "contact_form_success"
  | "whatsapp_click"
  | "phone_click"
  | "service_enquiry_click"
  | "portfolio_interaction";

export function trackEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
