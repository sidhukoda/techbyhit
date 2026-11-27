"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { completeServices, type CompleteServiceCard } from "@/data/complete-homepage";

const GROUPS: Array<{
  id: CompleteServiceCard["category"];
  label: string;
}> = [
  { id: "web-apps", label: "Web, Mobile & Storefronts" },
  { id: "seo-marketing", label: "Search, Ads & Social Growth" },
  { id: "design-media", label: "Brand, UI/UX & Media" },
  { id: "software-consulting", label: "Software, AI, Events & Strategy" },
];

export function ServicesShowcaseGrid() {
  const [selectedNumber, setSelectedNumber] = useState<string>("01");
  const [showFullDirectory, setShowFullDirectory] = useState<boolean>(false);

  const activeService =
    completeServices.find((s) => s.number === selectedNumber) ?? completeServices[0]!;
  const activeIndex = completeServices.findIndex((s) => s.number === activeService.number);

  function stepService(delta: number) {
    const next = (activeIndex + delta + completeServices.length) % completeServices.length;
    setSelectedNumber(completeServices[next]!.number);
  }

  return (
    <div className="space-y-8">
      {/* Editorial Master-Detail Studio Workbench */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Compact Grouped Hairline Directory (All 15 Services Selectable) */}
        <div className="space-y-6 lg:col-span-5" role="tablist" aria-label="All 15 Digital Services">
          {GROUPS.map((group) => {
            const items = completeServices.filter((s) => s.category === group.id);
            return (
              <div key={group.id}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#526075]">
                  {group.label}
                </p>
                <div className="divide-y divide-black/10 border-y border-black/10">
                  {items.map((svc) => {
                    const selected = svc.number === activeService.number;
                    return (
                      <button
                        key={svc.number}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`service-spec-${svc.number}`}
                        onClick={() => setSelectedNumber(svc.number)}
                        className={`group flex w-full items-center justify-between gap-3 py-3 text-left transition-colors ${
                          selected ? "text-[#6255d8]" : "text-[#222329] hover:text-[#6255d8]"
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span
                            className={`font-[var(--font-heading)] text-xs font-bold ${
                              selected ? "text-[#6255d8]" : "text-[#6e7179]"
                            }`}
                          >
                            {svc.number}
                          </span>
                          <span className={`text-sm sm:text-[15px] ${selected ? "font-bold" : "font-medium"}`}>
                            {svc.title}
                          </span>
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            selected
                              ? "translate-x-0.5 text-[#6255d8]"
                              : "text-[#8b8e96] group-hover:translate-x-0.5 group-hover:text-[#6255d8]"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Clean Architectural Specification Inspector */}
        <div className="lg:sticky lg:top-[116px] lg:col-span-7">
          <div
            id={`service-spec-${activeService.number}`}
            role="tabpanel"
            className="liquid-glass-panel p-6 sm:p-8 md:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcdde1] pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 items-center rounded bg-[#efedff] px-2.5 font-[var(--font-heading)] text-xs font-bold text-[#6255d8]">
                  Service {activeService.number} / 15
                </span>
                <span className="text-xs font-medium italic text-[#5c6068]">
                  {activeService.tagline}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepService(-1)}
                  aria-label="Previous service"
                  className="rounded border border-[#dcdde1] bg-white px-2.5 py-1 text-xs font-medium text-[#222329] hover:border-[#222329]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => stepService(1)}
                  aria-label="Next service"
                  className="rounded border border-[#dcdde1] bg-white px-2.5 py-1 text-xs font-medium text-[#222329] hover:border-[#222329]"
                >
                  Next
                </button>
              </div>
            </div>

            <h3 className="mt-5 font-[var(--font-heading)] text-2xl font-bold text-[#222329] md:text-3xl">
              {activeService.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#363940]">
              {activeService.description}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#5c6068]">
              {activeService.detailedExplanation}
            </p>

            {/* Clear 2-Column Breakdown Inside Inspector (No Nested Boxes) */}
            <div className="mt-7 grid grid-cols-1 gap-8 border-t border-[#dcdde1] pt-6 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
                  Solutions Covered
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#222329]">
                  {activeService.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6255d8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
                    Key Features &amp; Deliverables
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#363940]">
                    {activeService.keyFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#6255d8]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#dcdde1] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
                    Designed For
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#222329]">
                    {activeService.whoItHelps}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#dcdde1] pt-6">
              <Link
                href={activeService.href}
                className="btn-liquid-primary px-6 py-3 text-sm font-medium"
              >
                <span>{activeService.buttonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setShowFullDirectory((prev) => !prev)}
                className="text-xs font-semibold text-[#5c6068] underline underline-offset-4 hover:text-[#6255d8]"
              >
                {showFullDirectory ? "Hide full 15-service ledger" : "Compare all 15 services at once"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Scannable Full Ledger (Editorial Table-Style Rows, Never Heavy Boxes) */}
      {showFullDirectory && (
        <div className="divide-y divide-[#dcdde1] border-y border-[#dcdde1] pt-2">
          {completeServices.map((svc) => (
            <article
              key={svc.number}
              className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold text-[#6255d8]">
                  {svc.number} · {svc.tagline}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#222329]">{svc.title}</h3>
                <p className="mt-1.5 text-xs text-[#5c6068]">{svc.whoItHelps}</p>
              </div>
              <div className="space-y-2 lg:col-span-5">
                <p className="text-sm leading-relaxed text-[#363940]">
                  {svc.detailedExplanation}
                </p>
                <p className="text-xs text-[#5c6068]">
                  Includes: {svc.items.join(" · ")}
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href={svc.href}
                  className="btn-liquid-secondary px-4 py-2.5 text-xs font-semibold text-[#222329]"
                >
                  <span>{svc.buttonLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#6255d8]" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
