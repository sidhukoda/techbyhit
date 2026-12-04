"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutionGoals } from "@/data/complete-homepage";

export function GoalSelectorList() {
  const [selectedTitle, setSelectedTitle] = useState<string>(solutionGoals[0].title);
  const current =
    solutionGoals.find((g) => g.title === selectedTitle) ?? solutionGoals[0];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Goal Rows (Editorial List, No Card Clutter) */}
      <div className="divide-y divide-[#dcdde1] border-y border-[#dcdde1] lg:col-span-7">
        {solutionGoals.map((goal, idx) => {
          const active = goal.title === current.title;
          return (
            <button
              key={goal.title}
              type="button"
              onClick={() => setSelectedTitle(goal.title)}
              aria-pressed={active}
              className="flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors hover:text-[#0070f3]"
            >
              <span className="flex items-baseline gap-4">
                <span className="font-[var(--font-heading)] text-xs font-bold text-[#64748b]">
                  0{idx + 1}
                </span>
                <span
                  className={`font-[var(--font-heading)] text-lg md:text-xl ${
                    active ? "font-bold text-[#0070f3]" : "font-medium text-[#0f172a]"
                  }`}
                >
                  {goal.title}
                </span>
              </span>
              <span
                className={`hidden text-xs font-medium sm:inline ${
                  active ? "text-[#0070f3]" : "text-[#64748b]"
                }`}
              >
                {active ? "Selected" : "Inspect"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Focused Recommended Solution Readout */}
      <div className="lg:sticky lg:top-[116px] lg:col-span-5">
        <div className="liquid-glass-panel p-7 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0070f3]">
            Recommended Pathway
          </p>
          <h3 className="mt-3 font-[var(--font-heading)] text-2xl font-bold text-[#0f172a]">
            {current.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {current.description}
          </p>
          <div className="mt-5 border-t border-[#dce6f2] pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
              What You Get
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#0f172a]">
              {current.outcome}
            </p>
          </div>
          <div className="mt-7">
            <Link
              href={current.href}
              className="btn-liquid-primary px-5 py-3 text-sm font-medium"
            >
              <span>Explore Solution Pathway</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
