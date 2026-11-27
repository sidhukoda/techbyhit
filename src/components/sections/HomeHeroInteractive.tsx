"use client";

import { useEffect, useRef } from "react";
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
      <div>
        <div className="flex h-[310px] w-full items-center justify-center sm:h-[380px] lg:h-[440px]">
          <svg
            viewBox="0 0 340 260"
            className="h-full w-full max-w-[340px]"
            aria-hidden="true"
          >
            <rect
              x="46"
              y="136"
              width="52"
              height="92"
              fill="#FFFFFF"
              stroke="#181817"
              strokeWidth="1.5"
            />
            <rect x="128" y="96" width="56" height="132" fill="#181817" />
            <rect x="212" y="48" width="56" height="180" fill="#1B49B8" />
            <path
              d="M 32 162 L 288 42"
              stroke="#C98E14"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="mt-3 border-t border-[var(--color-border)] pt-4">
          <p className="text-sm text-[var(--color-muted)]">
            Engineering, Product Design, and Search Growth connected from the start.
          </p>
        </div>
      </div>
    ),
  }
);

export function HomeHeroInteractive() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !wrapperRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top 15%",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollProgress.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div ref={wrapperRef}>
      <ModularArchitectureScene scrollProgress={scrollProgress} />
    </div>
  );
}
