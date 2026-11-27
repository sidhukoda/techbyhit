"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ModularArchitectureScene = dynamic(
  () =>
    import("@/components/three/ModularArchitectureScene").then(
      (mod) => mod.ModularArchitectureScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface)] sm:h-[400px]">
        <p className="text-xs font-medium text-xs uppercase text-[var(--color-muted)]">
          Preparing 3D Architecture...
        </p>
      </div>
    ),
  }
);

const SCULPTURE_LAYERS = [
  {
    step: "01",
    title: "Design & Information Architecture",
    description:
      "Typography, layout spacing, and clear navigation define how customers orient themselves in the first three seconds.",
  },
  {
    step: "02",
    title: "Frontend & Backend Engineering",
    description:
      "React Server Components, strict TypeScript, and validated Node.js APIs separate concerns cleanly so updates never break stability.",
  },
  {
    step: "03",
    title: "Search Visibility & Organic Discovery",
    description:
      "Semantic HTML, structured JSON-LD, and crawlable content paths sit natively inside the codebase rather than bolted on afterward.",
  },
  {
    step: "04",
    title: "Connected Business Growth",
    description:
      "When design, engineering, and search reconnect into one system, your website turns visits into measurable enquiries across India.",
  },
];

export function ScrollSculptureSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [activeLayer, setActiveLayer] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 65%",
      end: "bottom 35%",
      scrub: true,
      onUpdate: (self) => {
        scrollProgress.current = Math.sin(self.progress * Math.PI);
        const idx = Math.min(
          SCULPTURE_LAYERS.length - 1,
          Math.floor(self.progress * SCULPTURE_LAYERS.length)
        );
        setActiveLayer(idx);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
      <div className="space-y-4 lg:col-span-5">
        {SCULPTURE_LAYERS.map((layer, index) => {
          const active = index === activeLayer;
          return (
            <div
              key={layer.step}
              className={`border p-5 transition-colors ${
                active
                  ? "border-[var(--color-ink)] bg-[var(--color-surface)]"
                  : "border-[var(--color-border)] bg-[var(--color-paper)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-medium px-2 py-0.5 text-xs ${
                    active
                      ? "bg-[var(--color-warm)] text-[var(--color-ink)]"
                      : "bg-[var(--color-warm)] text-[var(--color-muted)]"
                  }`}
                >
                  {layer.step}
                </span>
                <h3 className="text-lg">{layer.title}</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {layer.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <ModularArchitectureScene scrollProgress={scrollProgress} />
      </div>
    </div>
  );
}
