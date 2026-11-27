import Link from "next/link";
import styles from "@/app/home-v2.module.css";

interface IndustryMarqueeItem {
  label: string;
  href: string;
}

const ROW_ONE: readonly IndustryMarqueeItem[] = [
  { label: "Startups & Entrepreneurs", href: "/industries/startups" },
  { label: "Retail & E-Commerce", href: "/industries/ecommerce-companies" },
  { label: "Education & Institutions", href: "/industries/educational-institutions" },
  { label: "Healthcare & Wellness", href: "/industries/local-service-businesses" },
  { label: "Real Estate & Construction", href: "/industries/msmes" },
  { label: "Restaurants & Cafés", href: "/industries/local-service-businesses" },
  { label: "Travel & Hospitality", href: "/industries" },
];

const ROW_TWO: readonly IndustryMarqueeItem[] = [
  { label: "Events & Entertainment", href: "/industries" },
  { label: "Fashion & Lifestyle", href: "/industries/ecommerce-companies" },
  { label: "Professional Services", href: "/industries/professional-service-providers" },
  { label: "Local Businesses", href: "/industries/local-service-businesses" },
  { label: "Corporate Organisations", href: "/industries/established-enterprises" },
  { label: "Personal Brands", href: "/industries/professional-service-providers" },
  { label: "Non-Profit Organisations", href: "/industries" },
];

function MarqueeTrack({
  items,
  direction,
}: {
  items: readonly IndustryMarqueeItem[];
  direction: "left" | "right";
}) {
  return (
    <div className={styles.marqueeViewport}>
      <div
        className={`${styles.marqueeTrack} ${
          direction === "left" ? styles.marqueeTrackLeft : styles.marqueeTrackRight
        }`}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className={styles.marqueeGroup}
            aria-hidden={dup === 1 ? "true" : undefined}
          >
            {items.map((item) => (
              <Link
                key={`${dup}-${item.label}`}
                href={item.href}
                tabIndex={dup === 1 ? -1 : undefined}
                className={styles.marqueeChip}
              >
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function IndustryMarquee() {
  return (
    <div
      className={styles.industryMarqueeWrap}
      aria-label="Industries TechbyHIT works with"
    >
      <MarqueeTrack items={ROW_ONE} direction="left" />
      <MarqueeTrack items={ROW_TWO} direction="right" />
    </div>
  );
}
