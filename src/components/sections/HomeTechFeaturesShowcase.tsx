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
    tag: "Fast Performance",
    title: "Instant Loading Websites",
    copy: "Websites designed to open quickly even on everyday mobile data, helping more visitors stay, browse, and enquire.",
    specs: ["Fast Page Loads", "Mobile Friendly", "Search Ready"],
    image: "/images/tech-code-laptop.webp",
    alt: "Modern laptop workspace creating responsive fast-loading business websites",
    href: "/services/nextjs-development",
    cta: "Explore fast websites",
  },
  {
    tag: "AI & Smart Workflows",
    title: "Helpful Business Automation",
    copy: "Smart chat replies, automatic enquiry routing, WhatsApp updates, and time-saving workflows that handle repetitive office tasks.",
    specs: ["Instant Replies", "WhatsApp Updates", "Lead Sorting"],
    image: "/images/tech-ai-workstation.webp",
    alt: "Modern dual-screen workstation displaying automated business tools",
    href: "/services/ai-solutions",
    cta: "Explore automation",
  },
  {
    tag: "Security & Reliability",
    title: "Always-On Hosting & Backups",
    copy: "Safe HTTPS connections, regular cloud backups, and dependable uptime so your business stays open and trusted day and night.",
    specs: ["Safe & Encrypted", "Cloud Backups", "High Uptime"],
    image: "/images/tech-cloud-servers.webp",
    alt: "Structured modern cloud hosting infrastructure keeping business systems online",
    href: "/services/cloud-devops",
    cta: "Explore hosting & safety",
  },
  {
    tag: "Android & iOS Apps",
    title: "Everyday Mobile Applications",
    copy: "Smooth customer and booking apps built for easy one-hand tapping, instant updates, and repeat visits right on your buyer's phone.",
    specs: ["Android & iOS", "Live Notifications", "Easy Checkouts"],
    image: "/images/tech-mobile-app-hand.webp",
    alt: "Customer holding smartphone using a clean mobile business app",
    href: "/services/mobile-app-development",
    cta: "Explore mobile apps",
  },
  {
    tag: "Clear & Welcoming UI",
    title: "Modern Visual Design",
    copy: "Clear layouts, readable text, and inviting buttons so every visitor immediately understands what you do and reaches out comfortably.",
    specs: ["Easy Navigation", "Consistent Brand", "Desktop & Mobile"],
    image: "/images/tech-uiux-tablet.webp",
    alt: "Designer planning friendly website screens and layouts on a digital tablet",
    href: "/services/ui-ux-design",
    cta: "Explore visual design",
  },
  {
    tag: "Online Sales & Insights",
    title: "Online Stores & Order Tracking",
    copy: "Organized product catalogues, familiar UPI and card payments, live order alerts, and clear sales reports to help grow revenue.",
    specs: ["UPI & Card Pay", "Stock Updates", "Clear Reports"],
    image: "/images/tech-ecommerce-desk.webp",
    alt: "Online store owner preparing packaged orders using phone and laptop",
    href: "/services/ecommerce-development",
    cta: "Explore online stores",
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
