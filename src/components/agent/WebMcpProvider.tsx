"use client";

import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { homeServices, homeSolutions } from "@/data/home-redesign";

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorModelContext {
  registerTool?: (tool: WebMcpToolDefinition) => void;
}

declare global {
  interface Window {
    __techbyhitWebMcpRegistered?: boolean;
  }
}

export function WebMcpProvider() {
  useEffect(() => {
    if (typeof window === "undefined" || window.__techbyhitWebMcpRegistered) {
      return;
    }

    const nav = navigator as Navigator & { modelContext?: NavigatorModelContext };
    const register = nav.modelContext?.registerTool?.bind(nav.modelContext);
    if (!register) return;

    window.__techbyhitWebMcpRegistered = true;

    const baseUrl = siteConfig.url.replace(/\/$/, "");

    register({
      name: "list_techbyhit_services",
      description:
        "List TechbyHIT services such as website development, mobile apps, SEO, digital marketing, branding, UI/UX design, e-commerce, and AI automation.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Optional keyword filter for service titles or descriptions.",
          },
        },
      },
      execute: (args = {}) => {
        const q = String(args.query ?? "").trim().toLowerCase();
        const matches = homeServices.filter(
          (s) =>
            !q ||
            s.title.toLowerCase().includes(q) ||
            s.copy.toLowerCase().includes(q) ||
            s.lead.toLowerCase().includes(q)
        );
        return {
          services: matches.map((s) => ({
            title: s.title,
            lead: s.lead,
            copy: s.copy,
            highlights: s.points,
            url: `${baseUrl}${s.href}`,
          })),
        };
      },
    });

    register({
      name: "list_techbyhit_solutions",
      description:
        "List outcome-based business solutions offered by TechbyHIT across launch, growth, e-commerce, and automation stages.",
      inputSchema: {
        type: "object",
        properties: {},
      },
      execute: () => ({
        solutions: homeSolutions.map((sol) => ({
          title: sol.title,
          copy: sol.copy,
          includes: sol.includes,
          url: `${baseUrl}${sol.href}`,
        })),
      }),
    });

    register({
      name: "get_techbyhit_contact_info",
      description:
        "Get verified TechbyHIT contact email, telephone number, WhatsApp URL, working hours, and coverage regions.",
      inputSchema: {
        type: "object",
        properties: {},
      },
      execute: () => ({
        name: siteConfig.name,
        email: siteConfig.contact.email,
        telephone: "+917719606181",
        phoneDisplay: siteConfig.contact.phoneDisplay,
        whatsappUrl: siteConfig.contact.whatsappHref,
        serviceArea: siteConfig.contact.serviceArea,
        workingHours: siteConfig.contact.workingHours,
        contactPage: `${baseUrl}/contact`,
      }),
    });
  }, []);

  return null;
}
