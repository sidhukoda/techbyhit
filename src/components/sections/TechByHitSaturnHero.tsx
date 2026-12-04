"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ORBIT_RINGS,
  ORBIT_SERVICES,
  type OrbitRingId,
  type OrbitServiceNode,
} from "@/data/hero-orbit";
import { OrbitServiceIcon } from "@/components/sections/OrbitServiceIcons";
import styles from "./TechByHitSaturnHero.module.css";

type ViewportTier = "desktop" | "tablet" | "mobile";

interface ComputedRing {
  id: OrbitRingId;
  rx: number;
  ry: number;
  tiltDeg: number;
  periodSeconds: number;
  frontStroke: string;
  backStroke: string;
  strokeWidth: number;
}

const DEG_TO_RAD = Math.PI / 180;

export function TechByHitSaturnHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Default to desktop for deterministic first paint; client effect aligns measured dimensions.
  const [tier, setTier] = useState<ViewportTier>("desktop");
  const [stageDims, setStageDims] = useState({ width: 580, height: 444 });
  const [activeId, setActiveId] = useState<OrbitServiceNode["id"]>(
    "website-development"
  );
  const [hoveredId, setHoveredId] = useState<OrbitServiceNode["id"] | null>(null);
  const [touchSelectedId, setTouchSelectedId] = useState<
    OrbitServiceNode["id"] | null
  >(null);

  // Mutable animation state inside refs so the 60 FPS loop causes zero React re-renders.
  const speedMultiplierRef = useRef(1);
  const hoverPauseRef = useRef(false);
  const userPausedRef = useRef(false);
  const inViewRef = useRef(true);
  const tabVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const orbitElapsedRef = useRef(0);
  const floatElapsedRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    hoverPauseRef.current = hoveredId !== null;
    if (hoveredId !== null) {
      // Catch the hovered icon almost instantaneously so it stays locked directly under the cursor
      speedMultiplierRef.current = 0;
    }
  }, [hoveredId]);

  // Measure container cleanly and subscribe to viewport / reduced-motion preferences
  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => {
      reducedMotionRef.current = mqReduced.matches;
    };
    syncReduced();
    mqReduced.addEventListener("change", syncReduced);

    const measure = () => {
      const vw = window.innerWidth;
      const nextTier: ViewportTier =
        vw < 760 ? "mobile" : vw < 1024 ? "tablet" : "desktop";
      setTier(nextTier);

      const box = stageRef.current?.getBoundingClientRect();
      if (box && box.width > 0) {
        const w = Math.round(box.width);
        const h = Math.round(
          nextTier === "mobile" ? 296 : nextTier === "tablet" ? 390 : 444
        );
        setStageDims((prev) =>
          prev.width === w && prev.height === h ? prev : { width: w, height: h }
        );
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      mqReduced.removeEventListener("change", syncReduced);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Pause RAF when offscreen or when browser tab becomes backgrounded
  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(target);

    const onVisibility = () => {
      tabVisibleRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Derive visible services, badge dimensions, and spacious non-overlapping ring radii matching luminous Saturn look
  const layout = useMemo(() => {
    const badgeSize = tier === "mobile" ? 36 : tier === "tablet" ? 38 : 44;
    const planetSize = tier === "mobile" ? 78 : tier === "tablet" ? 90 : 106;
    const logoDisplaySize = tier === "mobile" ? 44 : tier === "tablet" ? 50 : 58;

    const ringCount = 2;
    const sideLabelReserve = tier === "mobile" ? badgeSize / 2 + 12 : badgeSize / 2 + 86;
    const maxSafeRx = Math.max(106, stageDims.width / 2 - sideLabelReserve);
    const maxSafeRy = Math.max(68, stageDims.height / 2 - badgeSize / 2 - 22);

    const visibleServices: OrbitServiceNode[] =
      tier === "mobile"
        ? ORBIT_SERVICES.filter((s) => s.mobileIncluded).map((s, idx) => ({
            ...s,
            ring: idx < 3 ? 1 : 2,
          }))
        : ORBIT_SERVICES.filter((s) => s.featuredHero);

    // Maintain clear vertical ellipse spacing so inner and outer labeled tiles never collide
    const minRingGapY = badgeSize + (tier === "mobile" ? 10 : 14);
    const ring1MinRy = Math.round(planetSize * 0.5 + badgeSize * 0.5 + 8);

    const computedRings: ComputedRing[] = ORBIT_RINGS.slice(0, ringCount).map(
      (ring, index) => {
        if (tier === "mobile") {
          const rx = ring.id === 1 ? Math.round(maxSafeRx * 0.68) : Math.round(maxSafeRx);
          const ry =
            ring.id === 1
              ? Math.max(58, ring1MinRy)
              : Math.min(maxSafeRy, Math.max(58, ring1MinRy) + minRingGapY);
          return { ...ring, rx, ry };
        }
        const rxScale = Math.min(1, maxSafeRx / 244);
        const rx = Math.round(ring.baseRx * rxScale);
        const ryScale = Math.min(1, maxSafeRy / 126);
        const baseRingRy = ORBIT_RINGS[0]?.baseRy ?? 74;
        const ryBase = Math.max(ring1MinRy, Math.round(baseRingRy * ryScale));
        const desiredRy =
          index === 0 ? ryBase : ryBase + Math.max(minRingGapY, Math.round(48 * ryScale));
        return {
          ...ring,
          rx,
          ry: Math.min(maxSafeRy, desiredRy),
        };
      }
    );

    const saturnCollar = {
      rx: Math.round(planetSize * 0.94),
      ry: Math.round(planetSize * 0.23),
      tiltDeg: -14,
    };

    // Pre-calculate evenly spaced angular offsets around each active ring
    const ringGroups = new Map<OrbitRingId, OrbitServiceNode[]>();
    for (const ring of computedRings) {
      ringGroups.set(ring.id, []);
    }
    for (const svc of visibleServices) {
      ringGroups.get(svc.ring)?.push(svc);
    }

    const placements = visibleServices.map((svc) => {
      const group = ringGroups.get(svc.ring) ?? [svc];
      const indexInRing = group.findIndex((item) => item.id === svc.id);
      const ringStaggerDeg = svc.ring === 1 ? -18 : svc.ring === 2 ? 24 : 8;
      const baseAngleDeg =
        ringStaggerDeg + (360 / Math.max(1, group.length)) * indexInRing;
      return {
        service: svc,
        baseAngleRad: baseAngleDeg * DEG_TO_RAD,
      };
    });

    return {
      badgeSize,
      planetSize,
      logoDisplaySize,
      saturnCollar,
      computedRings,
      placements,
    };
  }, [tier, stageDims]);

  // Helper to apply instantaneous node coordinates without triggering React renders
  const layoutRef = useRef(layout);
  useEffect(() => {
    layoutRef.current = layout;
  }, [layout]);

  // Continuous 60 FPS planetary orbit + smooth ease pause/resume loop
  useEffect(() => {
    let rafId = 0;
    let prevTime = performance.now();

    const applyPositions = (
      orbitTimeMs: number,
      floatTimeMs: number,
      px: number,
      py: number
    ) => {
      const current = layoutRef.current;

      // Central TechbyHIT Planet: gentle 6s vertical bob (+/- 6px) + subtle cursor shift
      if (planetRef.current) {
        const floatY = reducedMotionRef.current
          ? 0
          : Math.sin((floatTimeMs / 6000) * Math.PI * 2) * 6;
        const offsetX = px * 5;
        const offsetY = py * 4 + floatY;
        planetRef.current.style.transform = `translate3d(calc(-50% + ${offsetX.toFixed(2)}px), calc(-50% + ${offsetY.toFixed(2)}px), 0)`;
      }

      // Entire orbital plane tilts gently in perspective toward cursor while planet logo stays facing viewer
      if (planeRef.current) {
        const rotY = px * 5.2;
        const rotX = -py * 4.2;
        planeRef.current.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      const ringMap = new Map<OrbitRingId, ComputedRing>();
      for (const r of current.computedRings) ringMap.set(r.id, r);

      for (const { service, baseAngleRad } of current.placements) {
        const el = nodeRefs.current[service.id];
        const ring = ringMap.get(service.ring);
        if (!el || !ring) continue;

        const periodMs = ring.periodSeconds * 1000;
        const theta = baseAngleRad + (orbitTimeMs / periodMs) * Math.PI * 2;

        const lx = ring.rx * Math.cos(theta);
        const ly = ring.ry * Math.sin(theta);

        const tiltRad = ring.tiltDeg * DEG_TO_RAD;
        const cosT = Math.cos(tiltRad);
        const sinT = Math.sin(tiltRad);

        const x = lx * cosT - ly * sinT;
        const y = lx * sinT + ly * cosT;

        // Depth cue along local vertical ellipse axis (-1 = behind planet, +1 = closest front)
        const depth = Math.sin(theta);
        const isBehind = depth < 0;
        const isHighlighted = el.dataset.highlighted === "true";

        const baseScale = 0.87 + 0.16 * ((depth + 1) / 2);
        const scale = isHighlighted ? Math.max(1.14, baseScale + 0.12) : baseScale;
        const opacity = isHighlighted ? 1 : isBehind ? 0.82 + 0.12 * ((depth + 1) / 1) : 1;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.zIndex = isHighlighted ? "60" : isBehind ? "10" : "35";
        el.style.opacity = opacity.toFixed(2);
        el.dataset.pillPos = y >= -12 ? "below" : "above";
        el.dataset.labelSide = x < -10 ? "left" : "right";
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(48, now - prevTime);
      prevTime = now;

      const wantPause =
        userPausedRef.current ||
        hoverPauseRef.current ||
        !inViewRef.current ||
        !tabVisibleRef.current ||
        reducedMotionRef.current;

      const targetSpeed = wantPause ? 0 : 1;
      const easeRate = targetSpeed === 0 ? 0.45 : 0.1;
      speedMultiplierRef.current += (targetSpeed - speedMultiplierRef.current) * easeRate;
      if (Math.abs(speedMultiplierRef.current - targetSpeed) < 0.002) {
        speedMultiplierRef.current = targetSpeed;
      }

      if (inViewRef.current && tabVisibleRef.current) {
        orbitElapsedRef.current += dt * speedMultiplierRef.current;
        if (!reducedMotionRef.current && !userPausedRef.current) {
          floatElapsedRef.current += dt;
        }
      }

      // Hold perspective plane angle steady while hovering a specific node so it stays under the cursor
      if (!hoverPauseRef.current) {
        pointerCurrentRef.current.x +=
          (pointerTargetRef.current.x - pointerCurrentRef.current.x) * 0.08;
        pointerCurrentRef.current.y +=
          (pointerTargetRef.current.y - pointerCurrentRef.current.y) * 0.08;
      }

      applyPositions(
        orbitElapsedRef.current,
        floatElapsedRef.current,
        pointerCurrentRef.current.x,
        pointerCurrentRef.current.y
      );

      rafId = requestAnimationFrame(tick);
    };

    applyPositions(0, 0, 0, 0);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reducedMotionRef.current) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerTargetRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current = { x: 0, y: 0 };
    setHoveredId(null);
  };

  const handleNodeClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    service: OrbitServiceNode
  ) => {
    // On compact mobile screens or coarse touch input, first tap previews the service label;
    // tapping an already selected icon navigates directly to its service page.
    const isTouchOrCompact =
      tier === "mobile" ||
      (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);

    if (isTouchOrCompact && touchSelectedId !== service.id) {
      e.preventDefault();
      setTouchSelectedId(service.id);
      setActiveId(service.id);
    }
  };

  return (
    <div
      ref={containerRef}
      className={styles.saturnWrap}
      role="region"
      aria-label="TechbyHIT Saturn orbital digital services ecosystem"
    >
      <div
        ref={stageRef}
        className={styles.saturnStage}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div ref={planeRef} className={styles.saturnPlane}>
          {/* Layer 1: Back half of Saturn collar + orbital rings passing behind TechbyHIT planet */}
          <svg
            className={`${styles.ringSvg} ${styles.ringBackSvg}`}
            viewBox={`0 0 ${stageDims.width} ${stageDims.height}`}
            aria-hidden="true"
          >
            <g
              transform={`translate(${stageDims.width / 2}, ${stageDims.height / 2}) rotate(${layout.saturnCollar.tiltDeg})`}
            >
              <path
                d={`M ${-layout.saturnCollar.rx} 0 A ${layout.saturnCollar.rx} ${layout.saturnCollar.ry} 0 0 1 ${layout.saturnCollar.rx} 0`}
                fill="none"
                stroke="#CBD5E1"
                strokeWidth={3.2}
                strokeLinecap="round"
              />
            </g>
            {layout.computedRings.map((ring) => (
              <g
                key={`back-${ring.id}`}
                transform={`translate(${stageDims.width / 2}, ${stageDims.height / 2}) rotate(${ring.tiltDeg})`}
              >
                <path
                  d={`M ${-ring.rx} 0 A ${ring.rx} ${ring.ry} 0 0 1 ${ring.rx} 0`}
                  fill="none"
                  stroke={ring.backStroke}
                  strokeWidth={ring.strokeWidth}
                />
              </g>
            ))}
          </svg>

          {/* Layer 3: Central TechbyHIT Planet */}
          <div
            ref={planetRef}
            className={styles.centralPlanet}
            style={{
              width: `${layout.planetSize}px`,
              height: `${layout.planetSize}px`,
            }}
          >
            <div className={styles.planetBezel} aria-hidden="true" />
            <div
              className={styles.logoOpticalBox}
              style={{
                width: `${layout.logoDisplaySize}px`,
                height: `${layout.logoDisplaySize}px`,
              }}
            >
              <Image
                src="/brand/logo.png"
                alt="TechbyHIT central hub emblem"
                width={128}
                height={128}
                unoptimized
                priority
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* Layer 4: Front half of Saturn collar + orbital rings passing smoothly in front of lower planet rim */}
          <svg
            className={`${styles.ringSvg} ${styles.ringFrontSvg}`}
            viewBox={`0 0 ${stageDims.width} ${stageDims.height}`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="saturnAzureCollar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#005CE6" />
                <stop offset="56%" stopColor="#00B8FF" />
                <stop offset="100%" stopColor="#FF8A00" />
              </linearGradient>
            </defs>
            <g
              transform={`translate(${stageDims.width / 2}, ${stageDims.height / 2}) rotate(${layout.saturnCollar.tiltDeg})`}
            >
              <path
                d={`M ${layout.saturnCollar.rx} 0 A ${layout.saturnCollar.rx} ${layout.saturnCollar.ry} 0 0 1 ${-layout.saturnCollar.rx} 0`}
                fill="none"
                stroke="url(#saturnAzureCollar)"
                strokeWidth={4.2}
                strokeLinecap="round"
              />
            </g>
            {layout.computedRings.map((ring) => (
              <g
                key={`front-${ring.id}`}
                transform={`translate(${stageDims.width / 2}, ${stageDims.height / 2}) rotate(${ring.tiltDeg})`}
              >
                <path
                  d={`M ${ring.rx} 0 A ${ring.rx} ${ring.ry} 0 0 1 ${-ring.rx} 0`}
                  fill="none"
                  stroke={ring.frontStroke}
                  strokeWidth={ring.strokeWidth}
                />
              </g>
            ))}
          </svg>

          {/* Layers 2 & 5: Orbiting Service Icons with visible labels on desktop */}
          {layout.placements.map(({ service }) => {
            const isHovered = hoveredId === service.id;
            const isSelected = activeId === service.id;
            const showMobilePill = tier === "mobile" && touchSelectedId === service.id;
            const isCoral = service.accent === "coral";
            return (
              <Link
                key={service.id}
                ref={(el) => {
                  nodeRefs.current[service.id] = el;
                }}
                href={service.href}
                data-highlighted={isHovered ? "true" : "false"}
                aria-current={isSelected ? "true" : undefined}
                className={[
                  styles.orbitNode,
                  isCoral ? styles.orbitNodeCoral : styles.orbitNodePurple,
                  isSelected && !isCoral ? styles.orbitNodeSelected : "",
                  isSelected && isCoral ? styles.orbitNodeSelectedCoral : "",
                  isHovered ? styles.orbitNodeActive : "",
                  isHovered && isCoral ? styles.orbitNodeActiveCoral : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  width: `${layout.badgeSize}px`,
                  height: `${layout.badgeSize}px`,
                }}
                aria-label={`${service.title} — ${service.description}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    hoverPauseRef.current = true;
                    speedMultiplierRef.current = 0;
                    setHoveredId(service.id);
                    setActiveId(service.id);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    hoverPauseRef.current = false;
                    setHoveredId(null);
                  }
                }}
                onFocus={() => {
                  setHoveredId(service.id);
                  setActiveId(service.id);
                }}
                onBlur={() => setHoveredId(null)}
                onClick={(e) => handleNodeClick(e, service)}
              >
                <span className={styles.nodeIconFrame}>
                  <OrbitServiceIcon id={service.id} />
                </span>
                {tier !== "mobile" && (
                  <span className={styles.nodeInlineLabel} aria-hidden="true">
                    {service.shortTitle}
                  </span>
                )}
                {showMobilePill && (
                  <span className={styles.nodeLabelPill} aria-hidden="true">
                    {service.title}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
