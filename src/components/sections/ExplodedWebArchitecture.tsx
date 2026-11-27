"use client";

import { useState } from "react";

const WEB_LAYERS = [
  {
    index: "01",
    name: "User Interface",
    tech: "Semantic HTML + Tailwind CSS",
    detail:
      "Accessible headings, high-contrast typography, and responsive layouts tested across 320px to 1920px Indian devices.",
  },
  {
    index: "02",
    name: "React Components",
    tech: "Server & Isolated Client Islands",
    detail:
      "Static marketing copy stays on the server; only interactive forms, navigation menus, and 3D canvases ship client JavaScript.",
  },
  {
    index: "03",
    name: "Next.js Rendering",
    tech: "App Router (SSG & Dynamic SSR)",
    detail:
      "Pre-renders evergreen service and article pages into fast HTML so visitors and Googlebot never wait on blank client loaders.",
  },
  {
    index: "04",
    name: "Backend APIs",
    tech: "Node.js Route Handlers + Zod",
    detail:
      "Processes project enquiries, rate limiting, honeypot spam defense, and email delivery securely on the server.",
  },
  {
    index: "05",
    name: "Data Layer",
    tech: "Typed Content Modules & Structured Data",
    detail:
      "Manages services, case studies, and JSON-LD schemas directly in strict TypeScript without an exposed public admin panel.",
  },
  {
    index: "06",
    name: "Hosting Infrastructure",
    tech: "HTTPS, Security Headers & Caching",
    detail:
      "Serves AVIF/WebP imagery, CSP/HSTS headers, permanent 301 redirects, and clean XML sitemaps.",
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
