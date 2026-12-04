"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";

interface WebGLViewportProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  ariaLabel: string;
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function WebGLViewport({
  children,
  fallback,
  className = "",
  cameraPosition = [0, 0.2, 5.8],
  fov = 34,
  ariaLabel,
}: WebGLViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasWebGL = detectWebGLSupport();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanRender3D(!reducedMotion && hasWebGL);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!canRender3D || contextLost) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        shadows
        camera={{ position: cameraPosition, fov }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          dom.addEventListener("webglcontextlost", onLost, false);
        }}
      >
        <ambientLight intensity={1.1} />
        <hemisphereLight args={["#FFFFFF", "#ECE9E0", 0.7]} />
        <directionalLight
          position={[5, 8, 6]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <directionalLight position={[-5, 2, -3]} intensity={0.55} color="#E9EEF9" />
        <directionalLight position={[0, -3, 4]} intensity={0.3} color="#38BDF8" />
        {children}
      </Canvas>
    </div>
  );
}
