export type OrbitServiceId =
  | "website-development"
  | "mobile-app-development"
  | "seo-growth"
  | "digital-marketing"
  | "ai-automation"
  | "branding-design"
  | "ui-ux-design"
  | "ecommerce-solutions"
  | "custom-software"
  | "business-management"
  | "social-media"
  | "content-creation"
  | "event-management"
  | "educational-solutions"
  | "digital-consulting";

export type OrbitRingId = 1 | 2 | 3;

export type OrbitAccent = "purple" | "coral" | "charcoal";

export interface OrbitRingConfig {
  id: OrbitRingId;
  label: string;
  periodSeconds: number;
  baseRx: number;
  baseRy: number;
  tiltDeg: number;
  frontStroke: string;
  backStroke: string;
  strokeWidth: number;
}

export interface OrbitServiceNode {
  id: OrbitServiceId;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  href: string;
  ring: OrbitRingId;
  accent: OrbitAccent;
  /** Showcase the 8 clean primary labeled nodes on the desktop orbital hero. */
  featuredHero?: boolean;
  /** Keep the 6 most broadly requested capabilities active in compact mobile mode. */
  mobileIncluded?: boolean;
}

export const ORBIT_RINGS: readonly OrbitRingConfig[] = [
  {
    id: 1,
    label: "Inner Orbit",
    periodSeconds: 26,
    baseRx: 158,
    baseRy: 74,
    tiltDeg: -13,
    frontStroke: "#93C5FD",
    backStroke: "#E2E8F0",
    strokeWidth: 1.4,
  },
  {
    id: 2,
    label: "Outer Ecosystem",
    periodSeconds: 38,
    baseRx: 244,
    baseRy: 126,
    tiltDeg: -14,
    frontStroke: "#CBD5E1",
    backStroke: "#F1F5F9",
    strokeWidth: 1.25,
  },
  {
    id: 3,
    label: "Extended Orbit",
    periodSeconds: 48,
    baseRx: 268,
    baseRy: 160,
    tiltDeg: -9,
    frontStroke: "#CBD5E1",
    backStroke: "#F1F5F9",
    strokeWidth: 1.15,
  },
] as const;

export const ORBIT_SERVICES: readonly OrbitServiceNode[] = [
  // Primary Orbit (Inner — 4 spacious labeled nodes matching TechbyHIT reference composition)
  {
    id: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    description: "Build a professional online presence.",
    category: "Websites & Platforms",
    href: "/services/website-development",
    ring: 1,
    accent: "purple",
    featuredHero: true,
    mobileIncluded: true,
  },
  {
    id: "seo-growth",
    title: "SEO & Organic Growth",
    shortTitle: "SEO & Organic Growth",
    description: "Get discovered by the right customers.",
    category: "Search Visibility",
    href: "/services/search-engine-optimization",
    ring: 1,
    accent: "purple",
    featuredHero: true,
    mobileIncluded: true,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    description: "Turn attention into qualified enquiries.",
    category: "Business Growth",
    href: "/services/digital-marketing",
    ring: 1,
    accent: "coral",
    featuredHero: true,
    mobileIncluded: true,
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "App Development",
    description: "Bring your business into people's hands.",
    category: "Android & iOS",
    href: "/services/mobile-app-development",
    ring: 1,
    accent: "coral",
    featuredHero: true,
    mobileIncluded: true,
  },

  // Outer Orbit (4 airy ecosystem nodes matching reference clarity)
  {
    id: "ecommerce-solutions",
    title: "E-Commerce Solutions",
    shortTitle: "E-Commerce",
    description: "Sell products smoothly online.",
    category: "Online Commerce",
    href: "/services/ecommerce-development",
    ring: 2,
    accent: "coral",
    featuredHero: true,
    mobileIncluded: true,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI / UX Design",
    description: "Design smooth, easy-to-use digital experiences.",
    category: "App & Web Design",
    href: "/services/ui-ux-design",
    ring: 2,
    accent: "purple",
    featuredHero: true,
    mobileIncluded: true,
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    shortTitle: "AI / Automation",
    description: "Make everyday business tasks simpler and faster.",
    category: "Smart Automation",
    href: "/services/ai-solutions",
    ring: 2,
    accent: "purple",
    featuredHero: true,
  },
  {
    id: "branding-design",
    title: "Branding & Graphic Design",
    shortTitle: "Branding & Design",
    description: "Create a visual identity people remember.",
    category: "Brand Craft",
    href: "/services/branding-design",
    ring: 2,
    accent: "coral",
    featuredHero: true,
  },
  {
    id: "custom-software",
    title: "Custom Software",
    shortTitle: "Software",
    description: "Tailored systems built around your workflow.",
    category: "Custom Systems",
    href: "/services/software-development",
    ring: 2,
    accent: "charcoal",
  },
  {
    id: "business-management",
    title: "Business Management",
    shortTitle: "Operations",
    description: "Connect leads, billing and daily tasks.",
    category: "Process Automation",
    href: "/services/business-automation",
    ring: 2,
    accent: "purple",
  },

  // Outer Orbit (Outer — 48s per revolution, displayed on spacious desktop viewports)
  {
    id: "social-media",
    title: "Social Media Management",
    shortTitle: "Social Media",
    description: "Keep your audience consistently connected.",
    category: "Social Presence",
    href: "/services/social-media-marketing",
    ring: 3,
    accent: "coral",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    shortTitle: "Content",
    description: "Tell your brand story with clear visuals.",
    category: "Creative Media",
    href: "/services/content-marketing",
    ring: 3,
    accent: "purple",
  },
  {
    id: "event-management",
    title: "Event Management",
    shortTitle: "Events",
    description: "Manage registrations, ticketing and passes.",
    category: "Events & Ticketing",
    href: "/contact?service=Event+Management+Solutions",
    ring: 3,
    accent: "charcoal",
  },
  {
    id: "educational-solutions",
    title: "Educational Solutions",
    shortTitle: "Education",
    description: "Simplify learning portals and admissions.",
    category: "Institutions",
    href: "/industries/educational-institutions",
    ring: 3,
    accent: "purple",
  },
  {
    id: "digital-consulting",
    title: "Digital Consulting",
    shortTitle: "Consulting",
    description: "Plan your next digital step clearly.",
    category: "Strategy",
    href: "/our-approach",
    ring: 3,
    accent: "coral",
  },
] as const;
