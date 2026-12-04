"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { sixStageProcess } from "@/data/home";

export function ProcessJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = sixStageProcess[activeIndex] ?? sixStageProcess[0]!;

  return (
    <div className="space-y-10">
      <div className="relative">
        <div
          className="hidden h-px w-full bg-black/10 md:block"
          aria-hidden="true"
        >
          <motion.div
            className="h-full bg-[#0070f3]"
            animate={{ width: `${((activeIndex + 1) / sixStageProcess.length) * 100}%` }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <div
          className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          role="tablist"
          aria-label="Project delivery stages"
        >
          {sixStageProcess.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`border-b-2 pb-3 text-left transition-colors ${
                  active
                    ? "border-[#0070f3] text-[#0f172a]"
                    : "border-transparent text-[#475569] hover:text-[#0f172a]"
                }`}
              >
                <span className="block text-xs text-[#475569]">{stage.step}</span>
                <span className="mt-1 block text-base font-medium">{stage.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 border-t border-[#dce6f2] pt-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <h3 className="text-2xl text-[#0f172a] md:text-3xl">{current.whatHappens}</h3>
          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            <strong className="font-semibold text-[#0f172a]">Why it matters:</strong>{" "}
            {current.whyItMatters}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:col-span-7">
          <div>
            <p className="text-xs font-semibold text-[#0070f3]">What you receive</p>
            <p className="mt-2 text-sm leading-relaxed text-[#1e293b]">
              {current.customerReceives}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#0070f3]">Decisions made</p>
            <p className="mt-2 text-sm leading-relaxed text-[#1e293b]">
              {current.decisionsMade}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#0070f3]">What comes next</p>
            <p className="mt-2 text-sm leading-relaxed text-[#1e293b]">
              {current.whatComesNext}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
