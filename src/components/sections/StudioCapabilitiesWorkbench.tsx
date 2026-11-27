"use client";

import { useState } from "react";
import { HomeHeroInteractive } from "@/components/sections/HomeHeroInteractive";
import { ExplodedWebArchitecture } from "@/components/sections/ExplodedWebArchitecture";
import { GoogleAdsConceptPreview } from "@/components/sections/GoogleAdsConceptPreview";
import { MetaAdsConceptPreview } from "@/components/sections/MetaAdsConceptPreview";
import { MonitoringDemoPanel } from "@/components/sections/MonitoringDemoPanel";

const TABS = [
  {
    id: "architecture",
    label: "01. 3D Practice Model",
    subtitle: "Inspect how Engineering, Design & Growth reinforce each other.",
  },
  {
    id: "stack",
    label: "02. Web & Cloud Stack",
    subtitle: "Inspect the 6 technical layers inside modern websites and apps.",
  },
  {
    id: "campaigns",
    label: "03. Google & Meta Ads",
    subtitle: "See how search intent, ad copy and tracking match landing pages.",
  },
  {
    id: "monitoring",
    label: "04. Analytics & Care",
    subtitle: "Inspect how budget pacing, SSL health and error tracking work.",
  },
] as const;

export function StudioCapabilitiesWorkbench() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("architecture");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0]!;

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-2.5 border-b border-black/10 pb-5"
        role="tablist"
        aria-label="Inspect technical and marketing capabilities"
      >
        {TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={
                active
                  ? "btn-liquid-primary rounded-[6px] px-4 py-2.5 text-sm font-medium"
                  : "btn-liquid-secondary rounded-[6px] px-4 py-2.5 text-sm font-medium"
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <p className="text-sm font-medium text-[#526075]">{current.subtitle}</p>

      {activeTab === "architecture" && (
        <div className="liquid-glass-panel p-6 md:p-8">
          <HomeHeroInteractive />
        </div>
      )}

      {activeTab === "stack" && <ExplodedWebArchitecture />}

      {activeTab === "campaigns" && (
        <div className="space-y-8">
          <GoogleAdsConceptPreview />
          <MetaAdsConceptPreview />
        </div>
      )}

      {activeTab === "monitoring" && <MonitoringDemoPanel />}
    </div>
  );
}
