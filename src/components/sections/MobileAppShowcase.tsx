"use client";

import { useState } from "react";

const SCREENS = [
  {
    id: "discovery",
    tab: "01 Discovery & Onboarding",
    screenTitle: "Service Selection",
    screenSubtitle: "Clean touch-friendly options built for everyday Android screens.",
    items: ["Select City / Pin Code", "Choose Service Slot", "Transparent INR Estimate"],
    techNote: "Built with React Native or Flutter, keeping bundle size minimal and offline fallbacks graceful.",
  },
  {
    id: "workflow",
    tab: "02 Core Workflow",
    screenTitle: "Booking & Schedule",
    screenSubtitle: "Predictable multi-step state with clear validation and back navigation.",
    items: ["Available Time Slots", "OTP / Phone Verification", "Instant Summary Review"],
    techNote: "Connected to typed Node.js REST or GraphQL APIs with strict Zod request validation.",
  },
  {
    id: "sync",
    tab: "03 Sync & Store Release",
    screenTitle: "Live Order Status",
    screenSubtitle: "Push notifications, WhatsApp receipts, and reliable payment confirmation.",
    items: ["Payment Webhook Verified", "Status: Confirmed", "Download Invoice"],
    techNote: "Tested across real Android and iOS screen dimensions before Play Store & App Store submission.",
  },
] as const;

export function MobileAppShowcase() {
  const [activeId, setActiveId] = useState<string>(SCREENS[0].id);
  const current = SCREENS.find((s) => s.id === activeId) ?? SCREENS[0]!;

  return (
    <div className="grid grid-cols-1 gap-10 border-y border-[var(--color-border)] py-12 lg:grid-cols-12 lg:items-center">
      <div className="space-y-6 lg:col-span-7">
        <h2 className="text-2xl md:text-3xl">
          Interactive mobile product flows, stage by stage
        </h2>
        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {SCREENS.map((scr) => {
            const active = scr.id === current.id;
            return (
              <button
                key={scr.id}
                type="button"
                onClick={() => setActiveId(scr.id)}
                className={`block w-full py-4 text-left transition-colors ${
                  active ? "text-[var(--color-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                <p className={`text-base ${active ? "font-medium text-[var(--color-accent)]" : ""}`}>
                  {scr.tab}
                </p>
                {active && (
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                    {scr.techNote}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Realistic Product Screen Inside Device Frame */}
      <div className="flex justify-center lg:col-span-5">
        <div className="w-full max-w-[300px] border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3 text-xs text-[var(--color-muted)]">
            <span>TechbyHIT App Concept</span>
            <span>9:41</span>
          </div>
          <div className="mt-5">
            <h3 className="text-xl">{current.screenTitle}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
              {current.screenSubtitle}
            </p>
            <div className="mt-5 space-y-2.5">
              {current.items.map((item, idx) => (
                <div
                  key={item}
                  className={`border px-3.5 py-3 text-xs font-medium ${
                    idx === 0
                      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-ink)]"
                      : "border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink)]"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="btn-liquid-primary mt-6 w-full py-2.5 text-center text-xs font-medium">
              Continue
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

