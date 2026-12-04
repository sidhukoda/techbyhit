import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    slug: "education-campus-portal",
    title: "Academy & Coaching Institute Admissions Portal",
    category: "Web Development",
    label: "Concept Demonstration",
    summary:
      "Clear, welcoming website and admissions portal built for Indian colleges, coaching centres, and training institutes to organise courses, batches, and student enquiries.",
    problem:
      "Students and parents visiting institute websites frequently get lost in broken PDFs, unreadable schedules on phones, and slow enquiry forms.",
    solution:
      "Created an inviting educational portal pairing real campus photography, mobile-readable course directories, clear admission timelines, and direct WhatsApp/call guidance.",
    clientRequirements: [
      "Easy mobile navigation across courses, fee details, and batch timings",
      "Direct admission enquiry form with preferred stream and counselling callback",
      "Accessible reading sizes across desktop monitors and smartphones",
      "Structured programme pages supporting genuine city and course discovery",
    ],
    customerSolution:
      "VidyaPath Institute concept presents real campus life, clear course highlights, and straightforward enquiry steps so families can evaluate programmes comfortably.",
    deviceSummary: "Desktop Campus Website · Responsive Mobile Portal · Admissions Enquiry",
    technologies: ["Course Directory", "Mobile Friendly", "Admissions Form", "Local Discovery"],
    outcomes: [
      "Parents and students find batch timings and course eligibility within seconds",
      "Unified desktop and mobile admissions journey reducing drop-offs",
      "Clean structure ready for organic student search across cities",
    ],
    deliverables: [
      "Institute homepage & interactive programme directory",
      "Responsive mobile portal for schedules and batch updates",
      "Direct admissions enquiry workflow and WhatsApp guidance",
    ],
    timeline: "Concept Demonstration (3–5 weeks typical delivery)",
    architectureNotes:
      "VidyaPath Institute concept demonstrates how welcoming visuals, clear syllabus layout, and fast mobile navigation help educational teams win student trust.",
  },
  {
    slug: "indian-d2c-storefront-blueprint",
    title: "D2C Skincare & Wellness Storefront",
    category: "E-Commerce",
    label: "Concept Demonstration",
    summary:
      "Warm, botanical online store concept designed for Indian skincare shoppers browsing collections, reading ingredients, and checking out cleanly on 4G smartphones.",
    problem:
      "Online shoppers leave beauty and skincare stores when product photos load slowly, variant sizes feel buried, or mobile carts require too many steps.",
    solution:
      "Crafted a calm editorial storefront with full-bleed botanical product photography, clean collection browsing, transparent INR pricing, and a sticky one-thumb mobile shopping cart.",
    clientRequirements: [
      "Warm wellness brand aesthetic highlighting real amber serum & balm packaging",
      "Collection filtering by concern alongside crisp single-product detail layouts",
      "Effortless mobile shopping bag and UPI/card/COD checkout clarity",
      "Search-friendly category structure for botanical skincare shoppers in India",
    ],
    customerSolution:
      "A mobile-first wellness store concept uniting refined editorial product photography, scannable ingredient highlights, and a fast slide-out shopping bag tailored to Indian mobile buyers.",
    deviceSummary: "Laptop Storefront · Collection View · Mobile Cart & Checkout",
    technologies: ["Online Storefront", "Mobile Bag", "UPI & COD", "Fast Photos"],
    outcomes: [
      "Uncluttered mobile shopping journey from collection grid to bag checkout",
      "Clear botanical photography paired with readable INR variant pricing",
      "Structured category pages built for clean Google product discovery",
    ],
    deliverables: [
      "Custom e-commerce homepage & collection visual system",
      "Product showcase layouts with transparent routine steps",
      "Responsive mobile cart and UPI-ready checkout flow",
    ],
    timeline: "Concept Demonstration (4–6 weeks typical delivery)",
    architectureNotes:
      "Aara Botanicals is a concept demonstration crafted by TechbyHIT to show Indian D2C wellness brands how calm design and fast mobile shopping increase customer confidence.",
  },
  {
    slug: "b2b-msme-lead-portal",
    title: "B2B Industrial & MSME Enquiry Platform",
    category: "SEO & Growth",
    label: "Reference Architecture",
    summary:
      "Trustworthy corporate website architecture for Indian precision manufacturers showcasing shop-floor capabilities, part tolerances, and direct quote requests.",
    problem:
      "Industrial buyers and procurement managers struggle when manufacturers hide machine capacities inside heavy PDF brochures or fail to appear in search results.",
    solution:
      "Designed a crisp corporate manufacturing portal showcasing real shop-floor photography, readable part specification catalogues, ISO capability sections, and instant RFQ / WhatsApp enquiry paths.",
    clientRequirements: [
      "Trustworthy corporate identity showcasing CNC machining and laser fabrication",
      "Readable capability & material specification catalogue accessible directly in browser",
      "Simple quote request (RFQ) flow with batch quantities and WhatsApp contact",
      "Structured capability pages designed for Indian industrial buyer searches",
    ],
    customerSolution:
      "Kaveri Precision concept brings machine capacities, quality tolerances, and direct quote enquiries to the surface so procurement teams can evaluate capabilities within seconds.",
    deviceSummary: "Corporate Desktop Portal · HTML Spec Catalogue · Mobile RFQ Flow",
    technologies: ["Company Portal", "Spec Catalogue", "Quote Request", "Local SEO"],
    outcomes: [
      "Browseable browser specification tables replacing hard-to-read PDF files",
      "Direct enquiry paths pairing structured quote forms with WhatsApp/call access",
      "Regional search clarity across core manufacturing and machining capabilities",
    ],
    deliverables: [
      "Corporate industrial homepage & shop-floor showcase",
      "Browser-readable machinery & material specification catalogue",
      "Validated B2B RFQ enquiry workflow and contact routing",
    ],
    timeline: "Reference Architecture (3–5 weeks typical delivery)",
    architectureNotes:
      "Created by TechbyHIT as an industrial reference architecture tailored to how Indian OEMs and MSME procurement buyers evaluate manufacturing suppliers.",
  },
  {
    slug: "local-healthcare-clinic-web",
    title: "Multi-Speciality Clinic & Local SEO System",
    category: "Brand & UI",
    label: "Concept Demonstration",
    summary:
      "Accessible, calm clinic website and local visibility system featuring physician profiles, consultation timings, and straightforward mobile appointment booking.",
    problem:
      "Patients looking for a doctor often encounter tiny text, outdated clinic timings, and broken appointment forms on mobile phones.",
    solution:
      "Built a peaceful healthcare interface combining sunlit clinic photography, high-contrast typography, individual doctor schedules, and clear mobile slot booking alongside accurate local business details.",
    clientRequirements: [
      "Calm, reassuring reception photography and accessible patient-friendly reading sizes",
      "Individual doctor profiles with qualifications, departments, and OPD timings",
      "Direct mobile appointment booking and click-to-call reception links",
      "Consistent clinic location and hour details supporting genuine local discovery",
    ],
    customerSolution:
      "Aarogya Multi-Speciality concept gives patients immediate clarity on specialists, clinic hours, and same-day appointment availability across phones and desktops without visual clutter.",
    deviceSummary: "Desktop Clinic Portal · Doctor Directory · Mobile Booking View",
    technologies: ["Clinic Website", "Accessible UI", "Doctor Schedule", "Mobile Booking"],
    outcomes: [
      "Comfortable contrast and font sizes readable by patients of every age",
      "Clear specialist directory with accurate outpatient consultation windows",
      "Honest local search foundation with zero fabricated reviews or rank claims",
    ],
    deliverables: [
      "Clinic homepage & department hierarchy",
      "Doctor profile directory & OPD timetable views",
      "Mobile appointment booking flow & local business visibility setup",
    ],
    timeline: "Concept Demonstration (3–4 weeks typical delivery)",
    architectureNotes:
      "Designed as an accessible healthcare demonstration by TechbyHIT showing how clear design helps patients find the right doctor and book appointments comfortably.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
