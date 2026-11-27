export type ServicePillar = "technology" | "marketing" | "design" | "intelligence";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "development" | "marketing";
  pillar?: ServicePillar;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  problemsSolved: string[];
  subServices?: string[];
  scope: string[];
  deliverables: string[];
  technologies: string[];
  metricsExplained?: { name: string; meaning: string }[];
  processSteps: { title: string; detail: string }[];
  pricingNote: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Web Development" | "SEO & Growth" | "E-Commerce" | "Brand & UI";
  label: "Concept Demonstration" | "Internal Product" | "Reference Architecture";
  summary: string;
  problem: string;
  solution: string;
  clientRequirements?: string[];
  customerSolution?: string;
  deviceSummary?: string;
  technologies: string[];
  outcomes: string[];
  deliverables: string[];
  timeline: string;
  architectureNotes: string;
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    url: string;
  };
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedServices: string[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  summary: string;
  challenges: string[];
  approach: string[];
  recommendedServices: string[];
}

export interface TechnologyItem {
  name: string;
  category: string;
  businessBenefit: string;
  useCases: string[];
}

export interface SolutionItem {
  slug: string;
  objective: string;
  summary: string;
  problemContext: string;
  recommendedApproach: string[];
  recommendedServiceSlugs: string[];
  timelineEstimate: string;
}
