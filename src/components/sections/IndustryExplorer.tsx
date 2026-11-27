"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { industries } from "@/data/home";
import { services } from "@/content/services";

export function IndustryExplorer() {
  const [activeSlug, setActiveSlug] = useState(industries[0]?.slug ?? "");
  const current = industries.find((i) => i.slug === activeSlug) ?? industries[0];

  if (!current) return null;

  const recommended = services.filter((s) =>
    current.recommendedServices.includes(s.slug)
  );

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Industries TechbyHIT serves"
      >
        {industries.map((ind) => {
          const active = ind.slug === current.slug;
          return (
            <button
              key={ind.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSlug(ind.slug)}
              className={`rounded-[6px] border px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "border-[#222329] bg-[#222329] text-white"
                  : "border-[#dcdde1] bg-white text-[#222329] hover:border-[#222329]"
              }`}
            >
              {ind.name}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 gap-8 border border-[var(--color-border)] bg-[var(--color-paper)] p-7 md:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
              Sector Focus
            </p>
            <h3 className="mt-2 text-2xl md:text-3xl">{current.name}</h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              {current.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {recommended.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <span>{svc.shortTitle}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <p className="text-xs font-medium text-xs uppercase text-[var(--color-muted)]">
                Common Bottlenecks
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-ink)]">
                {current.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-ink)]" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
                TechbyHIT Approach
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-ink)]">
                {current.approach.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-accent)]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
