"use client";

import { useState } from "react";

export function DesignLaboratory() {
  const [viewMode, setViewMode] = useState<"wireframe" | "styled">("styled");
  const [accentToken, setAccentToken] = useState<"#0070f3" | "#0284c7" | "#0b1324">("#0070f3");

  return (
    <div id="design-lab" className="border-y border-[var(--color-border)] py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl">
            How layout and design work together
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Compare a clean page wireframe with the finished visual design.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setViewMode("wireframe")}
            aria-pressed={viewMode === "wireframe"}
            className={`border-b-2 pb-1 text-sm ${
              viewMode === "wireframe"
                ? "border-[var(--color-accent)] font-medium text-[var(--color-ink)]"
                : "border-transparent text-[var(--color-muted)]"
            }`}
          >
            Low-Fi Wireframe
          </button>
          <button
            type="button"
            onClick={() => setViewMode("styled")}
            aria-pressed={viewMode === "styled"}
            className={`border-b-2 pb-1 text-sm ${
              viewMode === "styled"
                ? "border-[var(--color-accent)] font-medium text-[var(--color-ink)]"
                : "border-transparent text-[var(--color-muted)]"
            }`}
          >
            Styled Tokens
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div
          className={`rounded-[16px] border p-6 md:p-8 lg:col-span-7 ${
            viewMode === "wireframe"
              ? "border-dashed border-[#0b1220] bg-white"
              : "liquid-glass-panel"
          }`}
        >
          <h3 className="text-2xl md:text-3xl">
            {viewMode === "wireframe"
              ? "[H1] Clear hierarchy before colour or styling"
              : "Clear hierarchy guides action without noise."}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
            {viewMode === "wireframe"
              ? "[Body] Concise two-line explanation clarifying target audience, deliverable, and next step."
              : "We verify clear spacing, modern Plus Jakarta Sans + Space Grotesk + Instrument Serif typography, and readable contrast across screens before launch."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span
              style={
                viewMode === "styled"
                  ? {
                      backgroundColor: accentToken,
                      color: "#FFFFFF",
                    }
                  : undefined
              }
              className={`inline-block rounded-[12px] px-5 py-2.5 text-sm font-medium ${
                viewMode === "wireframe"
                  ? "border border-dashed border-[#0b1220] text-[#0b1220]"
                  : "shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)]"
              }`}
            >
              {viewMode === "wireframe" ? "[Primary CTA]" : "Start a project"}
            </span>
            <span className="btn-liquid-secondary px-5 py-2.5 text-sm font-medium">
              {viewMode === "wireframe" ? "[Secondary Link]" : "Explore work"}
            </span>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-xs text-[var(--color-muted)]">Brand colour system</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {[
                { hex: "#0070f3" as const, name: "Electric Azure" },
                { hex: "#0284c7" as const, name: "Cyber Cyan" },
                { hex: "#0b1324" as const, name: "Midnight Slate" },
              ].map((tok) => (
                <button
                  key={tok.hex}
                  type="button"
                  onClick={() => setAccentToken(tok.hex)}
                  className={`flex items-center gap-2 border px-3 py-2 text-xs font-medium ${
                    accentToken === tok.hex
                      ? "border-[var(--color-ink)] bg-[var(--color-surface)]"
                      : "border-[var(--color-border)] bg-[var(--color-paper)]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5"
                    style={{ backgroundColor: tok.hex }}
                  />
                  <span>{tok.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--color-border)] pt-5">
            <p className="text-xs text-[var(--color-muted)]">Principal typefaces</p>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[var(--color-muted)]">Primary Display &amp; Body</dt>
                <dd className="text-xs font-medium text-[var(--color-ink)]">
                  Plus Jakarta Sans + Inter
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--color-muted)]">Metrics &amp; Architecture</dt>
                <dd className="font-[var(--font-tech)] text-xs font-semibold text-[var(--color-accent)]">
                  Space Grotesk
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--color-muted)]">Editorial Emphasis</dt>
                <dd className="font-serif-editorial text-lg italic text-[var(--color-ink)]">
                  Instrument Serif
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
