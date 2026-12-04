"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Edges, Float, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import { WebGLViewport } from "./WebGLViewport";

export const DISCIPLINE_PILLARS = [
  {
    id: "engineering",
    label: "Engineering",
    detail: "Websites, mobile apps, software systems and resilient APIs built to last.",
  },
  {
    id: "design",
    label: "Product Design",
    detail: "Clear typography, thoughtful user journeys and interfaces people trust.",
  },
  {
    id: "growth",
    label: "Marketing & Search",
    detail: "Google Ads, Meta Ads, organic search and honest measurement working together.",
  },
] as const;

function BrandKineticSculpture({
  scrollProgress,
  isMobile,
  activeId,
  onSelect,
}: {
  scrollProgress: React.MutableRefObject<number>;
  isMobile: boolean;
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const pillar1Ref = useRef<THREE.Mesh>(null);
  const pillar2Ref = useRef<THREE.Mesh>(null);
  const pillar3Ref = useRef<THREE.Mesh>(null);
  const arcRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const progress = scrollProgress.current;
    const pointerX = isMobile ? 0 : state.pointer.x * 0.24;
    const pointerY = isMobile ? 0 : state.pointer.y * 0.14;

    const targetRotY = -0.32 + progress * 0.65 + pointerX;
    const targetRotX = 0.14 - progress * 0.12 - pointerY;

    root.rotation.y += (targetRotY - root.rotation.y) * Math.min(1, delta * 3.5);
    root.rotation.x += (targetRotX - root.rotation.x) * Math.min(1, delta * 3.5);

    const spread = progress * 0.55;
    if (pillar1Ref.current) {
      pillar1Ref.current.position.x = -0.88 - spread * 0.4;
      pillar1Ref.current.position.y = -0.35 + (activeId === "design" ? 0.12 : 0);
    }
    if (pillar2Ref.current) {
      pillar2Ref.current.position.y = 0.05 + spread * 0.2 + (activeId === "engineering" ? 0.14 : 0);
    }
    if (pillar3Ref.current) {
      pillar3Ref.current.position.x = 0.88 + spread * 0.4;
      pillar3Ref.current.position.y = 0.45 + spread * 0.35 + (activeId === "growth" ? 0.14 : 0);
    }
    if (arcRef.current) {
      arcRef.current.rotation.z = 0.48 + progress * 0.18;
    }
  });

  return (
    <>
      <Float
        speed={isMobile ? 0.8 : 1.1}
        rotationIntensity={isMobile ? 0.02 : 0.04}
        floatIntensity={isMobile ? 0.08 : 0.12}
      >
        <group ref={rootRef}>
          {/* Pillar 1: Design (Warm Surface Slab) */}
          <RoundedBox
            ref={pillar1Ref}
            args={[0.56, 1.15, 0.56]}
            radius={0.04}
            smoothness={isMobile ? 1 : 3}
            position={[-0.88, -0.35, 0.15]}
            castShadow={!isMobile}
            onClick={(e) => {
              e.stopPropagation();
              onSelect("design");
            }}
          >
            <meshStandardMaterial
              color="#FFFFFF"
              roughness={0.28}
              metalness={0.08}
              emissive={activeId === "design" ? "#0070F3" : "#000000"}
              emissiveIntensity={activeId === "design" ? 0.08 : 0}
            />
            <Edges color="#CBD5E1" threshold={15} />
          </RoundedBox>

          {/* Pillar 2: Engineering (Deep Midnight Navy Monolith) */}
          <RoundedBox
            ref={pillar2Ref}
            args={[0.6, 1.75, 0.6]}
            radius={0.04}
            smoothness={isMobile ? 1 : 3}
            position={[0, 0.05, 0]}
            castShadow={!isMobile}
            onClick={(e) => {
              e.stopPropagation();
              onSelect("engineering");
            }}
          >
            <meshStandardMaterial
              color="#0B1324"
              roughness={0.32}
              metalness={0.24}
              emissive={activeId === "engineering" ? "#0070F3" : "#000000"}
              emissiveIntensity={activeId === "engineering" ? 0.14 : 0}
            />
            <Edges color="#475569" threshold={15} />
          </RoundedBox>

          {/* Pillar 3: Growth & Search (Electric Azure Ascending Pillar) */}
          <RoundedBox
            ref={pillar3Ref}
            args={[0.58, 2.35, 0.58]}
            radius={0.04}
            smoothness={isMobile ? 1 : 3}
            position={[0.88, 0.45, -0.1]}
            castShadow={!isMobile}
            onClick={(e) => {
              e.stopPropagation();
              onSelect("growth");
            }}
          >
            <meshStandardMaterial
              color="#0070F3"
              roughness={0.26}
              metalness={0.18}
              emissive={activeId === "growth" ? "#38BDF8" : "#000000"}
              emissiveIntensity={activeId === "growth" ? 0.14 : 0}
            />
            <Edges color="#38BDF8" threshold={15} />
          </RoundedBox>

          {/* Sweeping Trajectory Beam inspired by TechbyHIT Monogram Ribbon */}
          <mesh
            ref={arcRef}
            position={[0.04, 0.55, 0.46]}
            rotation={[0, 0, 0.48]}
            castShadow={!isMobile}
          >
            <boxGeometry args={[2.95, 0.14, 0.14]} />
            <meshStandardMaterial color="#00D2FF" roughness={0.25} metalness={0.25} />
            <Edges color="#7DD3FC" threshold={15} />
          </mesh>

          {/* Subtle Precision Orbit Ring connecting the system */}
          {!isMobile && (
            <mesh position={[0, 0.1, 0]} rotation={[1.32, 0.25, 0]}>
              <torusGeometry args={[1.65, 0.014, 12, 96]} />
              <meshStandardMaterial color="#181817" roughness={0.5} />
            </mesh>
          )}
        </group>
      </Float>

      {!isMobile && (
        <ContactShadows
          frames={1}
          position={[0, -1.25, 0]}
          opacity={0.16}
          scale={7.5}
          blur={2.8}
          far={3.5}
        />
      )}
    </>
  );
}

function SculptureStaticFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <svg viewBox="0 0 340 260" className="h-full w-full max-w-[340px]" aria-hidden="true">
        <rect x="46" y="136" width="52" height="92" fill="#FFFFFF" stroke="#181817" strokeWidth="1.5" />
        <rect x="128" y="96" width="56" height="132" fill="#181817" />
        <rect x="212" y="48" width="56" height="180" fill="#1B49B8" />
        <path d="M 32 162 L 288 42" stroke="#C98E14" strokeWidth="10" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function ModularArchitectureScene({
  scrollProgress,
}: {
  scrollProgress: React.MutableRefObject<number>;
}) {
  const [activeId, setActiveId] = useState<string>("engineering");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const current =
    DISCIPLINE_PILLARS.find((d) => d.id === activeId) ?? DISCIPLINE_PILLARS[0]!;

  return (
    <div>
      <WebGLViewport
        className="h-[310px] w-full sm:h-[380px] lg:h-[440px]"
        cameraPosition={[0.25, 0.25, 5.6]}
        fov={34}
        fallback={<SculptureStaticFallback />}
        ariaLabel="Interactive 3D architectural emblem showing TechbyHIT design, engineering, and growth pillars connected"
      >
        <BrandKineticSculpture
          scrollProgress={scrollProgress}
          isMobile={isMobile}
          activeId={activeId}
          onSelect={setActiveId}
        />
      </WebGLViewport>

      {/* Quiet Editorial Discipline Toggle without Card Borders */}
      <div className="mt-3 border-t border-[var(--color-border)] pt-4">
        <div className="flex flex-wrap items-center gap-6">
          {DISCIPLINE_PILLARS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`border-b-2 pb-1 text-sm transition-colors ${
                  active
                    ? "border-[var(--color-accent)] font-medium text-[var(--color-ink)]"
                    : "border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-sm text-[var(--color-muted)]">{current.detail}</p>
      </div>
    </div>
  );
}
