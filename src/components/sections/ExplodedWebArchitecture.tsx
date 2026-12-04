"use client";

import { useState } from "react";

const WEB_LAYERS = [
  {
    index: "01",
    name: "Clear Visual Layout",
    tech: "Clean Mobile & Desktop Design",
    detail:
      "Readable headings, comfortable spacing, and welcoming buttons tested from small smartphones to wide office monitors.",
  },
  {
    index: "02",
    name: "Interactive Experience",
    tech: "Instant Actions & Smooth Flow",
    detail:
      "Menus, sliders, service filters, and enquiry forms respond right away without slowing down the rest of your website.",
  },
  {
    index: "03",
    name: "Fast Page Speed",
    tech: "Lightweight Delivery on Mobile Data",
    detail:
      "Pages load cleanly even on everyday 4G networks so busy customers don't leave before seeing what you offer.",
  },
  {
    index: "04",
    name: "Verified Enquiry Forms",
    tech: "Spam Protection & Instant Alerts",
    detail:
      "Validates phone numbers and emails cleanly, blocks automated spam, and forwards leads straight to your inbox.",
  },
  {
    index: "05",
    name: "Organized Content & SEO",
    tech: "Search-Friendly Structure",
    detail:
      "Clear titles, helpful FAQs, and structured service details so Google easily understands and recommends your business.",
  },
  {
    index: "06",
    name: "Reliable Cloud Hosting",
    tech: "HTTPS Security & Automated Backups",
    detail:
      "Crisp photos, safe encryption locks, clean links, and daily monitoring keep your business always open online.",
  },
];

export function ExplodedWebArchitecture() {
  const [activeIndex, setActiveIndex] = useState("01");
  const current = WEB_LAYERS.find((l) => l.index === activeIndex) ?? WEB_LAYERS[0]!;

  return (
    <div id="architecture" className="border-y border-[var(--color-border)] py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:col-span-6">
          {WEB_LAYERS.map((layer) => {
            const active = layer.index === current.index;
            return (
              <button
                key={layer.index}
                type="button"
                onClick={() => setActiveIndex(layer.index)}
                className={`flex w-full items-center justify-between py-3.5 text-left transition-colors ${
                  active
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                }`}
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-xs text-[var(--color-muted)]">{layer.index}</span>
                  <span className="text-base font-medium">{layer.name}</span>
                </span>
                <span className="text-xs text-[var(--color-muted)]">{layer.tech}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-3 lg:col-span-6">
          <p className="text-xs text-[var(--color-muted)]">Layer {current.index}</p>
          <h3 className="text-2xl">{current.name}</h3>
          <p className="text-sm font-medium text-[var(--color-accent)]">{current.tech}</p>
          <p className="text-base leading-relaxed text-[var(--color-muted)]">
            {current.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
