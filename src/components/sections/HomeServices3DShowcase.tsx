"use client";

import { useCallback, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Megaphone,
  Palette,
  PenTool,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { homeServices } from "@/data/home-redesign";
import styles from "@/app/home-v2.module.css";

function renderServiceIcon(icon: string) {
  const cls = "h-[18px] w-[18px] stroke-[1.65]";
  switch (icon) {
    case "web":
      return <Globe className={cls} aria-hidden="true" />;
    case "app":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "search":
      return <Search className={cls} aria-hidden="true" />;
    case "growth":
      return <Megaphone className={cls} aria-hidden="true" />;
    case "brand":
      return <Palette className={cls} aria-hidden="true" />;
    case "design":
      return <Layout className={cls} aria-hidden="true" />;
    case "shop":
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case "ai":
      return <Cpu className={cls} aria-hidden="true" />;
    case "software":
      return <Layers className={cls} aria-hidden="true" />;
    case "social":
      return <Share2 className={cls} aria-hidden="true" />;
    case "content":
      return <PenTool className={cls} aria-hidden="true" />;
    case "event":
      return <Calendar className={cls} aria-hidden="true" />;
    case "education":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "care":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "strategy":
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

interface ServiceItemProps {
  service: (typeof homeServices)[number];
  displayIndex: number;
}

function HumanServiceItem({ service, displayIndex }: ServiceItemProps) {
  const itemRef = useRef<HTMLElement>(null);
  const [depth, setDepth] = useState({ rx: 0, ry: 0, active: false });

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const el = itemRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setDepth({
      rx: Number((-py * 3.5).toFixed(2)),
      ry: Number((px * 4).toFixed(2)),
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setDepth({ rx: 0, ry: 0, active: false });
  }, []);

  return (
    <article
      ref={itemRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={styles.serviceOpenItem}
      style={{
        transform: depth.active
          ? `perspective(1100px) rotateX(${depth.rx}deg) rotateY(${depth.ry}deg) translateY(-4px)`
          : "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      }}
    >
      <div className={styles.serviceMedia}>
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          loading="eager"
          sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 440px"
          className="object-cover"
        />
        <span className={styles.serviceMediaBadge}>
          {String(displayIndex).padStart(2, "0")}
        </span>
      </div>

      <div className={styles.serviceBody}>
        <div className={styles.serviceOpenHeader}>
          <span
            className={`${styles.serviceBareIcon} ${
              (displayIndex - 1) % 2 === 0
                ? styles.serviceIconCoral
                : styles.serviceIconPurple
            }`}
          >
            {renderServiceIcon(service.icon)}
          </span>
          <div className={styles.serviceTitleBlock}>
            <h3 className={styles.serviceCardTitle}>{service.title}</h3>
          </div>
        </div>

        <strong className={styles.serviceCardLead}>{service.lead}</strong>
        <p className={styles.serviceCardCopy}>{service.copy}</p>

        <ul className={styles.serviceChipList} aria-label={`${service.title} highlights`}>
          {service.points.slice(0, 4).map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <Link className={styles.cardLink} href={service.href}>
          <span>{service.cta}</span>
          <span className={styles.cardCircleArrow} aria-hidden="true">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </article>
  );
}

export function HomeServices3DShowcase() {
  return (
    <div className={styles.serviceGrid}>
      {homeServices.map((svc, idx) => (
        <HumanServiceItem key={svc.title} service={svc} displayIndex={idx + 1} />
      ))}
    </div>
  );
}
