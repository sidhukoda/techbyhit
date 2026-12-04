"use client";

import { useState } from "react";

const FORMATS = [
  {
    id: "feed",
    label: "Instagram Feed Concept",
    headline: "Built for 4G mobile shoppers across India",
    caption:
      "Fast D2C storefronts that load cleanly on everyday Android phones. Explore our blueprint.",
    cta: "Learn more",
    trackingNote: "Smart pixel and conversion tracking matching real enquiries cleanly.",
  },
  {
    id: "lead",
    label: "Lead Form & Retargeting Concept",
    headline: "Planning a website redesign this quarter?",
    caption:
      "Protect existing Google rankings with clean 301 redirects and transparent INR milestones.",
    cta: "Get scope guide",
    trackingNote: "Retargets 30-day site visitors who visited /services or /pricing without enquiring.",
  },
] as const;

export function MetaAdsConceptPreview() {
  const [activeId, setActiveId] = useState<string>(FORMATS[0].id);
  const current = FORMATS.find((f) => f.id === activeId) ?? FORMATS[0]!;

  return (
    <div className="grid grid-cols-1 gap-10 border-y border-[var(--color-border)] py-12 lg:grid-cols-12 lg:items-center">
      <div className="space-y-5 lg:col-span-6">
        <h2 className="text-2xl md:text-3xl">
          Illustrative Meta creative concepts and tracking flow
        </h2>
        <p className="text-base leading-relaxed text-[var(--color-muted)]">
          These mobile ad previews illustrate how creative angles, concise Indian
          English copy, and retargeting work together alongside Meta Pixel and
          server-side Conversions API.
        </p>

        <div className="flex flex-wrap gap-5 border-b border-[var(--color-border)] pb-3">
          {FORMATS.map((fmt) => (
            <button
              key={fmt.id}
              type="button"
              onClick={() => setActiveId(fmt.id)}
              className={`border-b-2 pb-1 text-sm transition-colors ${
                activeId === fmt.id
                  ? "border-[var(--color-accent)] font-medium text-[var(--color-ink)]"
                  : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>

        <div className="space-y-2 pt-2 text-sm text-[var(--color-ink)]">
          <p className="font-medium">Tracking & Attribution Architecture</p>
          <p className="text-[var(--color-muted)]">{current.trackingNote}</p>
        </div>
      </div>

      {/* Mobile Ad Frame Mockup */}
      <div className="flex justify-center lg:col-span-6">
        <div className="w-full max-w-[320px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3 text-xs">
            <span className="font-medium text-[var(--color-ink)]">TechbyHIT · Sponsored</span>
            <span className="text-[var(--color-muted)]">Illustrative Concept</span>
          </div>

          <div className="my-4 flex aspect-[4/3] flex-col justify-between rounded-[12px] border border-[#dce6f2] bg-[#080f1e] p-5 text-white">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
              TechbyHIT India
            </span>
            <p className="text-xl font-medium leading-snug text-white">
              {current.headline}
            </p>
          </div>

          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
            {current.caption}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
            <span className="text-xs text-[var(--color-muted)]">techbyhit.com</span>
            <span className="btn-liquid-primary rounded-[10px] px-3 py-1.5 text-xs font-medium">
              {current.cta}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

