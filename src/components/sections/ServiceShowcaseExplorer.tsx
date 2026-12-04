"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceVisualPanel } from "./ServiceVisualPanel";

const ALL_SERVICE_SHOWCASES = [
  {
    key: "website-development",
    label: "Website Development",
    title: "Credible Business Websites Built for Mobile & Desktop",
    summary:
      "Fast, mobile-friendly business pages with clear navigation, structured enquiry forms, and search readiness.",
    href: "/services/website-development",
  },
  {
    key: "mobile-app-development",
    label: "Mobile App Development",
    title: "Android & iOS Customer Applications",
    summary:
      "Order tracking, bookings, loyalty, and everyday customer utilities designed for smooth touch interaction.",
    href: "/services/mobile-app-development",
  },
  {
    key: "seo-growth",
    label: "SEO & Organic Growth",
    title: "Be Found When Customers Search on Google",
    summary:
      "Structured service pages, technical search health, and accurate local business visibility across cities.",
    href: "/services/search-engine-optimization",
  },
  {
    key: "digital-marketing",
    label: "Digital Marketing",
    title: "Google Search & Social Campaigns That Drive Enquiries",
    summary:
      "Intent-focused advertising connected to dedicated landing pages with transparent spend reporting.",
    href: "/services/digital-marketing",
  },
  {
    key: "branding-design",
    label: "Branding & Graphic Design",
    title: "Cohesive Brand Marks, Typography & Stationery",
    summary:
      "Memorable logos, brand guidelines, catalogues, packaging systems, and cohesive promotional graphics.",
    href: "/services/branding-design",
  },
  {
    key: "ui-ux-design",
    label: "UI/UX Design",
    title: "Clear Interfaces Designed Around Real Buyers",
    summary:
      "Thoughtful wireframes, high-contrast layouts, and intuitive user journeys before a single line of code ships.",
    href: "/services/ui-ux-design",
  },
  {
    key: "ecommerce-development",
    label: "E-Commerce Solutions",
    title: "Fast D2C & Retail Online Stores",
    summary:
      "Rich product photography, size/variant clarity, UPI checkout flows, and category discovery on 4G connections.",
    href: "/services/ecommerce-development",
  },
  {
    key: "ai-solutions",
    label: "AI & Business Automation",
    title: "Intelligent Assistants & Automated Enquiry Routing",
    summary:
      "Turn manual repetitive tasks into fast automated follow-ups, booking alerts, and smart summaries.",
    href: "/services/ai-solutions",
  },
  {
    key: "software-development",
    label: "Custom Software",
    title: "Tailored Operations Portals & SaaS Platforms",
    summary:
      "Replace disconnected spreadsheets with secure internal tools built specifically around your team workflow.",
    href: "/services/software-development",
  },
  {
    key: "social-media-marketing",
    label: "Social Media Management",
    title: "Consistent Content Calendars Across Instagram & LinkedIn",
    summary:
      "Editorial carousels, short-form videos, and regular storytelling keeping customers connected to your brand.",
    href: "/services/social-media-marketing",
  },
  {
    key: "event-management",
    label: "Event Management",
    title: "Registrations, QR Entry Passes & Digital Certificates",
    summary:
      "End-to-end event websites supporting participant signups, ticketing, and smooth post-event follow-ups.",
    href: "/contact?service=Event+Management+Solutions",
  },
  {
    key: "educational-solutions",
    label: "Educational Solutions",
    title: "Admissions Websites & Institution Management Tools",
    summary:
      "Course directories, student notice portals, attendance visibility, and simplified parent enquiry paths.",
    href: "/industries/educational-institutions",
  },
  {
    key: "content-marketing",
    label: "Content Creation",
    title: "Clear Website Copy, Buying Guides & Brand Media",
    summary:
      "Human-written service explanations and practical articles built around what buyers want to know.",
    href: "/services/content-marketing",
  },
  {
    key: "digital-consulting",
    label: "Digital Consulting",
    title: "Clear 90-Day Roadmaps Tailored to Your Budget",
    summary:
      "Practical digital planning connecting your website, branding, automation, and customer acquisition step by step.",
    href: "/our-approach",
  },
] as const;

export function ServiceShowcaseExplorer() {
  const [selectedKey, setSelectedKey] = useState<string>(ALL_SERVICE_SHOWCASES[0].key);
  const current =
    ALL_SERVICE_SHOWCASES.find((s) => s.key === selectedKey) ?? ALL_SERVICE_SHOWCASES[0];

  return (
    <div className="rounded-[22px] border border-[#dce6f2] bg-white/95 p-6 shadow-[0_10px_28px_rgba(15,23,42,0.045)] md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0070f3]">
            Visual Capability Guide · 14 Disciplines
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl">
            Preview how each service looks for your business
          </h2>
        </div>
        <span className="text-xs font-medium text-[#475569]">
          Select any discipline below
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2"
          role="tablist"
          aria-label="Service visual disciplines"
        >
          {ALL_SERVICE_SHOWCASES.map((item) => {
            const active = item.key === current.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedKey(item.key)}
                className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#0b1324] bg-[#0b1324] text-white"
                    : "border-[#dce6f2] bg-[#f1f7fe] text-[#0f172a] hover:border-[#0070f3] hover:text-[#0070f3]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-5 lg:col-span-7">
          <ServiceVisualPanel slug={current.key} />

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-4">
            <div className="max-w-xl">
              <h3 className="text-xl text-[#0f172a]">{current.title}</h3>
              <p className="mt-1 text-sm text-[#475569]">{current.summary}</p>
            </div>
            <Link
              href={current.href}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b1324] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0070f3]"
            >
              <span>Explore {current.label}</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
