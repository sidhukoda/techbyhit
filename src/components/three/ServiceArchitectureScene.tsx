"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Edges, Float, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import { WebGLViewport } from "./WebGLViewport";

export type ServiceVisualMode = "web" | "design" | "seo" | "software";

function ServiceModel({ mode }: { mode: ServiceVisualMode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const targetY = -0.28 + state.pointer.x * 0.24;
    const targetX = 0.18 - state.pointer.y * 0.16;
    group.rotation.y += (targetY - group.rotation.y) * Math.min(1, delta * 3.5);
    group.rotation.x += (targetX - group.rotation.x) * Math.min(1, delta * 3.5);
  });

  if (mode === "web") {
    return (
      <group ref={groupRef}>
        <RoundedBox args={[2.1, 0.14, 1.4]} radius={0.03} position={[0, 0.85, 0]} castShadow>
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          <Edges color="#CBD5E1" threshold={15} />
        </RoundedBox>
        <RoundedBox args={[2.1, 0.16, 1.4]} radius={0.03} position={[0, 0.28, 0]} castShadow>
          <meshStandardMaterial color="#0070F3" roughness={0.28} />
          <Edges color="#38BDF8" threshold={15} />
        </RoundedBox>
        <RoundedBox args={[2.1, 0.16, 1.4]} radius={0.03} position={[0, -0.28, 0]} castShadow>
          <meshStandardMaterial color="#0B1324" roughness={0.35} />
          <Edges color="#475569" threshold={15} />
        </RoundedBox>
        <RoundedBox args={[1.4, 0.16, 1.0]} radius={0.03} position={[0, -0.82, 0]} castShadow>
          <meshStandardMaterial color="#00D2FF" roughness={0.3} />
          <Edges color="#7DD3FC" threshold={15} />
        </RoundedBox>
      </group>
    );
  }

  if (mode === "design") {
    return (
      <group ref={groupRef}>
        <RoundedBox args={[2.2, 1.45, 0.1]} radius={0.04} position={[0, 0, -0.25]} castShadow>
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          <Edges color="#CBD5E1" threshold={15} />
        </RoundedBox>
        <RoundedBox args={[0.9, 0.9, 0.16]} radius={0.03} position={[-0.48, 0.12, 0.12]} castShadow>
          <meshStandardMaterial color="#0070F3" roughness={0.28} />
        </RoundedBox>
        <RoundedBox args={[0.75, 0.4, 0.16]} radius={0.03} position={[0.52, 0.35, 0.22]} castShadow>
          <meshStandardMaterial color="#0B1324" roughness={0.35} />
        </RoundedBox>
        <RoundedBox args={[0.75, 0.4, 0.16]} radius={0.03} position={[0.52, -0.2, 0.22]} castShadow>
          <meshStandardMaterial color="#00D2FF" roughness={0.3} />
        </RoundedBox>
      </group>
    );
  }

  if (mode === "seo") {
    return (
      <group ref={groupRef}>
        <RoundedBox args={[0.85, 0.85, 0.85]} radius={0.05} position={[0, 0, 0]} castShadow>
          <meshStandardMaterial color="#0070F3" roughness={0.28} />
        </RoundedBox>
        <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.03} position={[1.15, 0.52, 0.2]} castShadow>
          <meshStandardMaterial color="#00D2FF" roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.03} position={[-1.15, 0.42, -0.2]} castShadow>
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          <Edges color="#CBD5E1" threshold={15} />
        </RoundedBox>
        <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.03} position={[0.95, -0.62, -0.2]} castShadow>
          <meshStandardMaterial color="#0B1324" roughness={0.35} />
        </RoundedBox>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <RoundedBox args={[1.1, 0.55, 1.1]} radius={0.04} position={[-0.52, 0.35, 0]} castShadow>
        <meshStandardMaterial color="#0070F3" roughness={0.28} />
      </RoundedBox>
      <RoundedBox args={[1.1, 0.55, 1.1]} radius={0.04} position={[0.52, -0.35, 0.2]} castShadow>
        <meshStandardMaterial color="#0B1324" roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.45, 0.45, 0.45]} radius={0.03} position={[0.6, 0.48, -0.2]} castShadow>
        <meshStandardMaterial color="#00D2FF" roughness={0.3} />
      </RoundedBox>
    </group>
  );
}

const MODE_CAPTIONS: Record<ServiceVisualMode, { title: string; layers: string[] }> = {
  web: {
    title: "Layered Website & App Architecture",
    layers: ["Interface Layer", "Component Rendering", "Application Logic", "API & Data"],
  },
  design: {
    title: "Brand & Design System Assembly",
    layers: ["Editorial Grid", "Type Hierarchy", "Brand Marks", "Interactive Flows"],
  },
  seo: {
    title: "Search Discovery & Growth Network",
    layers: ["Core Hub", "Crawlable Structure", "Topic Clusters", "Local Signals"],
  },
  software: {
    title: "Modular AI & Operations Stack",
    layers: ["Core Workflow", "Typed APIs", "Automated Alerts"],
  },
};

export function ServiceArchitectureScene({ mode }: { mode: ServiceVisualMode }) {
  const caption = MODE_CAPTIONS[mode];

  return (
    <div>
      <WebGLViewport
        className="h-[250px] w-full sm:h-[290px]"
        cameraPosition={[0, 0.2, 4.9]}
        fov={35}
        ariaLabel={caption.title}
        fallback={
          <div className="flex h-full items-center justify-center bg-[#f7f7f5] p-6 text-sm text-[#5c6068]">
            {caption.title}
          </div>
        }
      >
        <Float speed={1.1} rotationIntensity={0.05} floatIntensity={0.12}>
          <ServiceModel mode={mode} />
        </Float>
        <ContactShadows frames={1} position={[0, -1.35, 0]} opacity={0.18} scale={6} blur={2.4} far={3} />
      </WebGLViewport>
      <div className="border-t border-[#dcdde1] pt-3">
        <p className="text-sm font-semibold text-[#222329]">{caption.title}</p>
        <p className="mt-1 text-xs text-[#5c6068]">{caption.layers.join(" · ")}</p>
      </div>
    </div>
  );
}
