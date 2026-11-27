"use client";

import { useState } from "react";

const SEARCH_CONCEPTS = [
  {
    intent: "B2B Software / Web Enquiry",
    query: "custom web application development company india",
    headline: "Custom Web Applications in India | Next.js & Node.js | TechbyHIT",
    url: "techbyhit.com/services/software-development",
    description:
      "Scope, design and engineer reliable web portals and SaaS tools with clear INR milestones and full source-code ownership.",
    landingMatch: "Lands directly on /services/software-development with interactive architecture breakdown and enquiry planner.",
  },
  {
    intent: "Local Service Lead Generation",
    query: "dental clinic website and local seo services pune",
    headline: "Website Design & Local SEO for Clinics | TechbyHIT India",
    url: "techbyhit.com/services/local-seo",
    description:
      "Mobile-first clinic websites with one-tap WhatsApp, phone booking and verified local search hygiene across Indian cities.",
    landingMatch: "Lands on /services/local-seo with direct WhatsApp, call and consultation booking links.",
  },
] as const;

export function GoogleAdsConceptPreview() {
  const [selected, setSelected] = useState(0);
  const current = SEARCH_CONCEPTS[selected] ?? SEARCH_CONCEPTS[0]!;

  return (
    <div className="border-y border-[var(--color-border)] py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl">
            How search intent connects to landing pages
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Illustrative Google Search Ad concepts showing query-to-landing alignment.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {SEARCH_CONCEPTS.map((item, idx) => (
            <button
              key={item.intent}
              type="button"
              onClick={() => setSelected(idx)}
              className={`border-b-2 pb-1 text-sm transition-colors ${
                selected === idx
                  ? "border-[var(--color-accent)] font-medium text-[var(--color-ink)]"
                  : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {item.intent}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Search Query + Ad Specimen */}
        <div className="bg-[var(--color-surface)] p-6 shadow-[var(--shadow-subtle)] lg:col-span-7">
          <div className="border border-[var(--color-border)] bg-[var(--color-paper)] px-4 py-2.5 text-sm text-[var(--color-ink)]">
            <span className="mr-2 text-xs text-[var(--color-muted)]">Search query:</span>
            <span>{current.query}</span>
          </div>

          <div className="mt-5 border-l-2 border-[var(--color-accent)] pl-5">
            <p className="text-xs font-medium text-[var(--color-ink)]">
              Sponsored · {current.url}
            </p>
            <p className="mt-1 text-lg font-medium text-[var(--color-accent)]">
              {current.headline}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
              {current.description}
            </p>
          </div>
        </div>

        {/* Landing & Tracking Connection */}
        <div className="space-y-4 lg:col-span-5">
          <p className="text-sm font-medium text-[var(--color-ink)]">
            Aligned conversion path
          </p>
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {current.landingMatch}
          </p>
          <p className="border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-muted)]">
            Negative keywords filter out unrelated job-seeker or free-template searches
            before clicks consume your INR daily budget.
          </p>
        </div>
      </div>
    </div>
  );
}

