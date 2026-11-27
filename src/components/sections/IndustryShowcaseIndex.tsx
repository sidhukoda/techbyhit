"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { completeIndustries } from "@/data/complete-homepage";

export function IndustryShowcaseIndex() {
  const [selectedName, setSelectedName] = useState<string>(completeIndustries[0]!.name);
  const current =
    completeIndustries.find((ind) => ind.name === selectedName) ?? completeIndustries[0]!;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div className="flex flex-wrap gap-2.5 lg:col-span-7">
        {completeIndustries.map((industry) => {
          const active = industry.name === current.name;
          return (
            <button
              key={industry.name}
              type="button"
              onClick={() => setSelectedName(industry.name)}
              aria-pressed={active}
              className={
                active
                  ? "btn-liquid-primary rounded-[6px] px-4 py-2.5 text-sm font-medium"
                  : "btn-liquid-secondary rounded-[6px] px-4 py-2.5 text-sm font-medium"
              }
            >
              {industry.name}
            </button>
          );
        })}
      </div>

      <div className="liquid-glass-panel p-7 lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6255d8]">
          Industry Breakdown
        </p>
        <h3 className="mt-2 font-[var(--font-heading)] text-2xl font-bold text-[#222329]">
          {current.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#5c6068]">{current.focus}</p>
        <div className="mt-5 border-t border-[#dcdde1] pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
            Commonly Paired Capabilities
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#222329]">
            {current.typicalStack}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={current.href} className="btn-liquid-secondary px-4 py-2.5 text-sm">
            View {current.name}
          </Link>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-[#6255d8] hover:underline"
          >
            <span>All industry guides</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
