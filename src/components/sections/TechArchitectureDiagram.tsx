"use client";

import { useState } from "react";

const ARCH_LAYERS = [
  {
    id: "frontend",
    label: "01 Frontend & UI Layer",
    stack: "React, Next.js App Router, Tailwind CSS, Three.js",
    role: "Renders server-first HTML immediately for Googlebot and mobile visitors, then hydrates lightweight interactive modules and 3D scenes.",
  },
  {
    id: "backend",
    label: "02 Backend & API Layer",
    stack: "Node.js Route Handlers, TypeScript, Zod",
    role: "Validates enquiries, enforces rate limits, handles workflow webhooks, and keeps credentials exclusively on the server.",
  },
  {
    id: "data",
    label: "03 Data & Content Layer",
    stack: "Typed Content Modules, MDX, PostgreSQL (when required)",
    role: "Stores structured service definitions, case studies, and educational articles cleanly without vulnerable public admin dashboards.",
  },
  {
    id: "infra",
    label: "04 Hosting, Security & QA",
    stack: "HTTPS, CSP & HSTS Headers, Playwright E2E",
    role: "Protects routes, maintains 301/410 redirect hygiene, and verifies every viewport from 320px to 1920px before deployment.",
  },
];

export function TechArchitectureDiagram() {
  const [selectedId, setSelectedId] = useState("frontend");
  const current = ARCH_LAYERS.find((l) => l.id === selectedId) ?? ARCH_LAYERS[0]!;

  return (
    <div className="border border-[var(--color-border)] bg-[var(--color-paper)] p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Interactive System Architecture Map
        </p>
        <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-muted)]">
          Select a layer to inspect
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-2.5 lg:col-span-6">
          {ARCH_LAYERS.map((layer) => {
            const active = layer.id === current.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedId(layer.id)}
                className={`flex w-full items-center justify-between rounded-[6px] border px-4 py-3.5 text-left transition-colors ${
                  active
                    ? "border-[#222329] bg-[#222329] text-white"
                    : "border-[#dcdde1] bg-white text-[#222329] hover:border-[#222329]"
                }`}
              >
                <span className="font-[var(--font-heading)] text-base font-medium">
                  {layer.label}
                </span>
                <span
                  className={`text-[11px] font-medium ${
                    active ? "text-white/85" : "text-[#5c6068]"
                  }`}
                >
                  {active ? "SELECTED" : "INSPECT"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            {current.label}
          </p>
          <p className="mt-2 font-[var(--font-heading)] text-xl font-medium text-[var(--color-ink)]">
            {current.stack}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
            {current.role}
          </p>
        </div>
      </div>
    </div>
  );
}
