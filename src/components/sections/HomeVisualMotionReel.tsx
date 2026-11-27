import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "@/app/home-v2.module.css";

interface SpotlightCard {
  tag: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  href: string;
}

const DIGITAL_MARKETING_SPOTLIGHTS: readonly SpotlightCard[] = [
  {
    tag: "Analytics & Search ROI",
    title: "Campaigns Backed by Real Data",
    copy: "Clear attribution, monthly search performance tracking, and budget focus tuned for qualified enquiries.",
    image: "/images/dm-team-analytics.webp",
    alt: "Digital marketing strategists reviewing monthly growth analytics chart on a tablet",
    href: "/services/digital-marketing",
  },
  {
    tag: "Segmentation & Targeting",
    title: "Reaching High-Intent Buyers",
    copy: "Audience segmentation, Google Ads, and social retargeting matched cleanly to your landing pages.",
    image: "/images/dm-growth-overhead.webp",
    alt: "Marketing team organizing audience segmentation notes beside live search campaign charts",
    href: "/services/google-ads",
  },
  {
    tag: "Reporting & Conversion",
    title: "From Impressions to Conversations",
    copy: "Readable KPI dashboards, content planning, and landing page optimisation focused on lead quality.",
    image: "/images/tech-analytics-dashboard.webp",
    alt: "Analytics laptop displaying campaign traffic trends, active users, and channel attribution graphs",
    href: "/services/analytics-tracking",
  },
] as const;

interface MotionReelCard {
  label: string;
  category: string;
  image: string;
  alt: string;
  href: string;
}

const MOTION_ROW_ONE: readonly MotionReelCard[] = [
  {
    label: "Next.js & Web Engineering",
    category: "Core Technology",
    image: "/images/tech-code-laptop.webp",
    alt: "Software engineer writing production code on laptop",
    href: "/services/nextjs-development",
  },
  {
    label: "Cloud & Server Operations",
    category: "DevOps & APIs",
    image: "/images/tech-cloud-servers.webp",
    alt: "Structured data center server infrastructure and network racks",
    href: "/services/cloud-devops",
  },
  {
    label: "Full-Stack Product Builds",
    category: "Software Craft",
    image: "/images/tech-software-desk.webp",
    alt: "Developer coding responsive frontend stylesheet on laptop desk",
    href: "/services/website-development",
  },
  {
    label: "Search & Campaign Analytics",
    category: "Digital Marketing",
    image: "/images/dm-team-analytics.webp",
    alt: "Monthly marketing growth analytics review",
    href: "/services/google-ads",
  },
  {
    label: "Product & Tech Teams",
    category: "Studio Delivery",
    image: "/images/tech-startup-workstations.webp",
    alt: "Modern tech company studio and software engineering workstations",
    href: "/services/software-development",
  },
  {
    label: "Mobile App Experiences",
    category: "Android & iOS",
    image: "/images/mobile-workspace.webp",
    alt: "Mobile application testing desk with smartphone and laptop",
    href: "/services/mobile-app-development",
  },
] as const;

const MOTION_ROW_TWO: readonly MotionReelCard[] = [
  {
    label: "AI & Smart Automation",
    category: "Workflow Intelligence",
    image: "/images/tech-ai-workstation.webp",
    alt: "Dual monitor software engineering workstation running automation logic",
    href: "/services/ai-solutions",
  },
  {
    label: "UI / UX Design Systems",
    category: "Human Interface",
    image: "/images/tech-uiux-tablet.webp",
    alt: "Product designer crafting interface components on tablet and desktop",
    href: "/services/ui-ux-design",
  },
  {
    label: "Conversion Reporting",
    category: "Funnel Insights",
    image: "/images/dm-data-presentation.webp",
    alt: "Analyst reviewing marketing funnel data on laptop",
    href: "/services/conversion-rate-optimization",
  },
  {
    label: "Brand Identity Studio",
    category: "Design & Packaging",
    image: "/images/brand-studio.webp",
    alt: "Graphic designer working with colour swatches and tablet",
    href: "/services/branding-design",
  },
  {
    label: "Digital Marketing Strategy",
    category: "Campaigns & Growth",
    image: "/images/marketing-strategy.webp",
    alt: "Marketing strategy team reviewing visual charts",
    href: "/services/digital-marketing",
  },
  {
    label: "Live Event Platforms",
    category: "Tickets & Passes",
    image: "/images/event-conference.webp",
    alt: "Conference auditorium crowd and stage lighting",
    href: "/contact?service=Event+Management+Solutions",
  },
] as const;

export function HomeVisualMotionReel() {
  return (
    <div className={styles.visualShowcaseWrap}>
      {/* Featured 3-Column Real HD Digital Marketing Cards */}
      <div className={styles.dmFeatureGrid}>
        {DIGITAL_MARKETING_SPOTLIGHTS.map((item) => (
          <Link key={item.title} href={item.href} className={`${styles.dmFeatureCard} w-full`}>
            <div className={styles.dmFeatureMedia}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                loading="eager"
                sizes="(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 440px"
                className="object-cover"
              />
            </div>
            <div className={styles.dmFeatureBody}>
              <span className={styles.dmFeatureTag}>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <span className={styles.dmFeatureLink}>
                <span>Explore service</span>
                <span className={styles.cardCircleArrow} aria-hidden="true">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Continuous Dual Studio & Tech HD Gallery Strips (Eager loaded, CSS marquee, zero smoothscroll lag) */}
      <div
        className={styles.motionReelSection}
        aria-label="Gallery of real TechbyHIT engineering and digital marketing photography"
      >
        <div className={styles.marqueeViewport}>
          <div className={`${styles.marqueeTrack} ${styles.motionReelTrackLeft}`}>
            {[0, 1].map((dup) => (
              <div
                key={`row1-${dup}`}
                className={styles.motionReelGroup}
                aria-hidden={dup === 1 ? "true" : undefined}
              >
                {MOTION_ROW_ONE.map((card) => (
                  <Link
                    key={`r1-${dup}-${card.label}`}
                    href={card.href}
                    tabIndex={dup === 1 ? -1 : undefined}
                    className={styles.motionReelCard}
                  >
                    <div className={styles.motionReelImgWrap}>
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 760px) 250px, 340px"
                        className="object-cover"
                      />
                    </div>
                    <div className={styles.motionReelMeta}>
                      <span>{card.category}</span>
                      <strong>{card.label}</strong>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.marqueeViewport}>
          <div className={`${styles.marqueeTrack} ${styles.motionReelTrackRight}`}>
            {[0, 1].map((dup) => (
              <div
                key={`row2-${dup}`}
                className={styles.motionReelGroup}
                aria-hidden={dup === 1 ? "true" : undefined}
              >
                {MOTION_ROW_TWO.map((card) => (
                  <Link
                    key={`r2-${dup}-${card.label}`}
                    href={card.href}
                    tabIndex={dup === 1 ? -1 : undefined}
                    className={styles.motionReelCard}
                  >
                    <div className={styles.motionReelImgWrap}>
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 760px) 250px, 340px"
                        className="object-cover"
                      />
                    </div>
                    <div className={styles.motionReelMeta}>
                      <span>{card.category}</span>
                      <strong>{card.label}</strong>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
