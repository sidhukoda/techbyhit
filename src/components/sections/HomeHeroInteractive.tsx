"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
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
          <Image
            src="/brand/logo.png"
            alt="TechbyHIT emblem"
            width={160}
            height={160}
            unoptimized
            className="h-36 w-36 object-contain sm:h-44 sm:w-44"
          />
        </div>
        <div className="mt-3 border-t border-[var(--color-border)] pt-4">
          <p className="text-sm text-[var(--color-muted)]">
            Design, Development, and Search Growth connected from the start.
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
