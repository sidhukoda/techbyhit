"use client";

import { useState } from "react";
import Link from "next/link";

const MONITORING_TABS = [
  {
    id: "marketing",
    label: "Marketing pacing",
    source: "Authorized Google Ads + GA4 API (Illustrative sample data)",
    freshness: "Scheduled 4-hour sync (reflects platform attribution delay)",
    metrics: [
      { key: "Search budget pacing", val: "Sample: 62% of INR monthly allocation" },
      { key: "Verified enquiry events", val: "Sample: GTM form + WhatsApp click triggers" },
      { key: "Cost-per-lead threshold", val: "Alert when CPL exceeds 7-day baseline by 25%" },
    ],
  },
  {
    id: "website",
    label: "Website uptime & SSL",
    source: "HTTP probe + Lighthouse telemetry (Illustrative sample data)",
    freshness: "5-minute availability checks",
    metrics: [
      { key: "SSL & domain expiry", val: "Sample: Alert 21 days ahead of renewal" },
      { key: "Form endpoint health", val: "Sample: Periodic HTTP 200 verification" },
      { key: "Core Web Vitals budget", val: "Target LCP <= 2.5s, INP <= 200ms, CLS <= 0.1" },
    ],
  },
  {
    id: "application",
    label: "Application & APIs",
    source: "OpenTelemetry + Sentry stream (Illustrative sample data)",
    freshness: "Near real-time exception grouping",
    metrics: [
      { key: "Unhandled exceptions", val: "Sample: Grouped trace alerts to engineering" },
      { key: "Database latency", val: "Sample: Slow-query threshold tracking" },
      { key: "Webhook queue", val: "Sample: Failed payload notification" },
    ],
  },
  {
    id: "bi",
    label: "Business reporting",
    source: "Looker Studio digest (Illustrative sample data)",
    freshness: "Daily morning summary",
    metrics: [
      { key: "Channel lead mix", val: "Sample: Organic Search vs Paid Search vs Direct" },
      { key: "Spend vs enquiry log", val: "Sample: Monthly INR reconciliation" },
      { key: "Privacy boundary", val: "Aggregated counts only, zero public PII" },
    ],
  },
] as const;

export function MonitoringDemoPanel() {
  const [activeId, setActiveId] = useState<string>(MONITORING_TABS[0].id);
  const current =
    MONITORING_TABS.find((t) => t.id === activeId) ?? MONITORING_TABS[0]!;

  return (
    <div className="border-y border-[var(--color-border)] py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="text-sm text-[var(--color-muted)]">
          Illustrative demonstration using synthetic sample figures. Private client
          telemetry is never exposed publicly.
        </p>
        <Link
          href="/services/monitoring-intelligence"
          className="text-sm font-medium text-[var(--color-accent)] hover:underline"
        >
          Read Monitoring & Intelligence overview
        </Link>
      </div>

      <div
        className="mt-6 flex flex-wrap gap-6 border-b border-[var(--color-border)] pb-3"
        role="tablist"
        aria-label="Monitoring categories"
      >
        {MONITORING_TABS.map((tab) => {
          const active = tab.id === current.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(tab.id)}
              className={`border-b-2 pb-1 text-sm transition-colors ${
                active
                  ? "border-[var(--color-accent)] font-medium text-[var(--color-ink)]"
                  : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-muted)]">
          <span>Source: {current.source}</span>
          <span>Sync cadence: {current.freshness}</span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {current.metrics.map((m) => (
            <div key={m.key} className="border-t border-[var(--color-border-strong)] pt-4">
              <p className="text-xs text-[var(--color-muted)]">{m.key}</p>
              <p className="mt-1.5 text-sm font-medium text-[var(--color-ink)]">{m.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
