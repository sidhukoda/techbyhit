import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "@/app/home-v2.module.css";

interface TechFeatureItem {
  tag: string;
  title: string;
  copy: string;
  specs: readonly string[];
  image: string;
  alt: string;
  href: string;
  cta: string;
}

const ADVANCED_TECH_FEATURES: readonly TechFeatureItem[] = [
  {
    tag: "Next.js & Edge Speed",
    title: "Sub-Second Web Architecture",
    copy: "Server-rendered App Router pages, lean bundle splitting, and Core Web Vitals optimization tuned for everyday mobile networks.",
    specs: ["SSR + Static Edge", "Core Web Vitals", "Semantic SEO"],
    image: "/images/tech-code-laptop.webp",
    alt: "Software engineer developing production Next.js frontend code on a laptop",
    href: "/services/nextjs-development",
    cta: "Explore web architecture",
  },
  {
    tag: "AI & Smart Workflows",
    title: "Applied AI & Business Automation",
    copy: "Practical AI support assistants, smart lead routing, automated WhatsApp follow-ups, and CRM sync without workflow noise.",
    specs: ["AI Chat Triage", "WhatsApp Pipelines", "CRM Sync"],
    image: "/images/tech-ai-workstation.webp",
    alt: "Developer dual-monitor workstation running full-stack software and automation workflows",
    href: "/services/ai-solutions",
    cta: "Explore AI automation",
  },
  {
    tag: "Cloud & API Infrastructure",
    title: "High-Availability Cloud & Security",
    copy: "Type-safe API endpoints, structured cloud databases, HTTPS hardening, automated backups, and uptime telemetry built to scale.",
    specs: ["REST & Webhooks", "Cloud Hosting", "Security Hardening"],
    image: "/images/tech-cloud-servers.webp",
    alt: "Structured modern cloud server rack cabling inside an enterprise data center",
    href: "/services/cloud-devops",
    cta: "Explore cloud & APIs",
  },
  {
    tag: "Android & iOS Apps",
    title: "Cross-Platform Mobile Engineering",
    copy: "Responsive mobile experiences crafted for fast one-thumb checkout, live booking status, and push engagement across phones.",
    specs: ["iOS & Android", "Offline Sync", "Push & Deep Links"],
    image: "/images/tech-mobile-app-hand.webp",
    alt: "User testing a mobile application interface on smartphone in a clean modern workspace",
    href: "/services/mobile-app-development",
    cta: "Explore mobile apps",
  },
  {
    tag: "Interactive UI / UX",
    title: "Design Systems & Prototyping",
    copy: "Component-driven interfaces designed in human-centric clarity so visitors find what they need and enquire effortlessly.",
    specs: ["Design Tokens", "Accessible UI", "Responsive Flows"],
    image: "/images/tech-uiux-tablet.webp",
    alt: "Product designer refining interactive UI wireframes and component layouts on tablet and desktop",
    href: "/services/ui-ux-design",
    cta: "Explore UI/UX systems",
  },
  {
    tag: "Commerce & Telemetry",
    title: "Online Stores & Conversion Analytics",
    copy: "Frictionless product catalogues, UPI/card payment flows, live order tracking, and GA4 attribution built to lift sales.",
    specs: ["UPI Checkout", "Inventory Sync", "GA4 Attribution"],
    image: "/images/tech-ecommerce-desk.webp",
    alt: "E-commerce entrepreneur scanning shipping label beside laptop and packed customer orders",
    href: "/services/ecommerce-development",
    cta: "Explore commerce tech",
  },
] as const;

export function HomeTechFeaturesShowcase() {
  return (
    <div className={styles.techFeaturesGrid}>
      {ADVANCED_TECH_FEATURES.map((item, idx) => (
        <Link
          key={item.title}
          href={item.href}
          className={`${styles.techFeatureCard} ${
            idx % 2 === 0 ? styles.techFeatureCardCoral : styles.techFeatureCardPurple
          }`}
        >
          <div className={styles.techFeatureMedia}>
            <Image
              src={item.image}
              alt={item.alt}
              fill
              loading="eager"
              sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 440px"
              className="object-cover"
            />
          </div>

          <div className={styles.techFeatureBody}>
            <span
              className={`${styles.techFeaturePill} ${
                idx % 2 === 0 ? styles.techPillCoral : styles.techPillPurple
              }`}
            >
              {item.tag}
            </span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>

            <div className={styles.techFeatureTags}>
              {item.specs.map((spec) => (
                <span key={spec}>{spec}</span>
              ))}
            </div>

            <div className={styles.techFeatureFooter}>
              <span>{item.cta}</span>
              <span className={styles.cardCircleArrow} aria-hidden="true">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
