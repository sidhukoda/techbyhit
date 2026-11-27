"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { getServicesByPillar } from "@/content/services";
import type { ServicePillar } from "@/types";

const DISCIPLINES: {
  id: ServicePillar;
  title: string;
  intro: string;
  illustrationLabel: string;
}[] = [
  {
    id: "technology",
    title: "Technology and engineering",
    intro:
      "Websites, mobile applications, custom software, e-commerce platforms, APIs, and cloud infrastructure engineered for everyday speed and maintainability.",
    illustrationLabel: "Web · Mobile · APIs · Cloud",
  },
  {
    id: "marketing",
    title: "Digital marketing and advertising",
    intro:
      "Search engine optimization, Google Ads, Meta Ads, PPC, content strategy, social media, and permission-based email and WhatsApp communication.",
    illustrationLabel: "Search · Paid Media · Content",
  },
  {
    id: "design",
    title: "Design and creative services",
    intro:
      "User research, information architecture, wireframes, design systems, website and app UI/UX, brand identity, and motion graphics.",
    illustrationLabel: "Research · Systems · Craft",
  },
  {
    id: "intelligence",
    title: "Analytics, automation and monitoring",
    intro:
      "GA4 & Tag Manager setup, website uptime and SSL health monitoring, practical AI workflows, workflow automation, and security hardening.",
    illustrationLabel: "Measurement · Workflows · Uptime",
  },
];

export function LifecycleShowcase() {
  const [activeId, setActiveId] = useState<ServicePillar>("technology");
  const current = DISCIPLINES.find((d) => d.id === activeId) ?? DISCIPLINES[0]!;
  const matchedServices = getServicesByPillar(current.id);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
      {/* Left: Open Typographic Discipline Index */}
      <div
        className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:col-span-5"
        role="tablist"
        aria-label="Service disciplines"
      >
        {DISCIPLINES.map((disc) => {
          const selected = disc.id === current.id;
          return (
            <button
              key={disc.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`discipline-panel-${disc.id}`}
              onClick={() => setActiveId(disc.id)}
              className={`block w-full py-6 text-left transition-colors ${
                selected
                  ? "text-[var(--color-ink)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              <span
                className={`block text-xl md:text-2xl ${
                  selected ? "font-medium text-[var(--color-accent)]" : ""
                }`}
              >
                {disc.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Changing Editorial Description & Sub-Service Links */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`discipline-panel-${current.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-[var(--color-ink)]">
              {current.intro}
            </p>

            {/* Clean Hairline Architecture Diagram */}
            <div className="border-y border-[var(--color-border)] py-5">
              <p className="text-xs text-[var(--color-muted)]">
                Connected scope: {current.illustrationLabel}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {matchedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group border-b border-[var(--color-border)] pb-3 transition-colors hover:border-[var(--color-ink)]"
                >
                  <p className="text-base font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
                    {svc.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--color-muted)]">
                    {svc.summary}
                  </p>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
