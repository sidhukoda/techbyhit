import { z } from "zod";

export const businessObjectives = [
  "Launch a new website or digital presence",
  "Redesign or migrate an existing website",
  "Build custom software, SaaS, or mobile app",
  "Generate leads with Google Ads, Meta Ads, or SEO",
  "Automate workflows, analytics, or monitoring",
  "Full technology and marketing partnership",
] as const;

export const multiServiceOptions = [
  "Website Development",
  "Mobile App Development",
  "Custom Software / SaaS",
  "E-Commerce Storefront",
  "UI/UX & Brand Design",
  "SEO & Content",
  "Google Ads / Meta Ads / PPC",
  "Analytics & Monitoring",
  "AI & Workflow Automation",
  "Cloud, Security & Maintenance",
] as const;

export const budgetRangesInr = [
  "Under ₹25,000",
  "₹25,000 - ₹60,000",
  "₹60,000 - ₹1,50,000",
  "₹1,50,000 - ₹3,50,000",
  "₹3,50,000+",
  "Not sure yet, need guidance",
] as const;

export const timelineOptions = [
  "Within 2 to 4 weeks",
  "1 to 2 months",
  "2 to 3+ months",
  "Flexible / Exploring",
] as const;

export const contactSchema = z.object({
  primaryObjective: z.string().trim().min(2, "Please select a business objective."),
  service: z.string().trim().min(2, "Please select at least one required service."),
  businessStage: z
    .string()
    .trim()
    .max(80)
    .optional()
    .default("Existing business"),
  existingWebsite: z.string().trim().max(200).optional().default(""),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project or goals.")
    .max(2500, "Project description must be 2,500 characters or fewer."),
  budgetInr: z.string().trim().min(2, "Please select an estimated budget range."),
  timeline: z.string().trim().max(80).optional().default("Flexible / Exploring"),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your company or business name.")
    .max(120, "Business name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+\d][\d\s-]{8,18}$/,
      "Please enter a valid Indian or international phone number."
    ),
  consent: z.literal(true, {
    message: "Please confirm that TechbyHIT may contact you regarding this enquiry.",
  }),
  // Honeypot field
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
