import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { projects } from "@/content/projects";
import { articles } from "@/content/articles";
import { industries } from "@/data/home";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const nowIso = new Date().toISOString();

  const staticRoutes = [
    "",
    "/about",
    "/our-approach",
    "/services",
    "/solutions",
    "/industries",
    "/work",
    "/case-studies",
    "/technologies",
    "/products",
    "/pricing",
    "/estimator",
    "/resources",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
  ].map((route) => ({
    url: `${siteConfig.url}${route || "/"}`,
    lastModified: nowIso,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: nowIso,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const solutionRoutes = solutions.map((sol) => ({
    url: `${siteConfig.url}/solutions/${sol.slug}`,
    lastModified: nowIso,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const industryRoutes = industries.map((ind) => ({
    url: `${siteConfig.url}/industries/${ind.slug}`,
    lastModified: nowIso,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const caseStudyRoutes = projects.map((project) => ({
    url: `${siteConfig.url}/case-studies/${project.slug}`,
    lastModified: nowIso,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${siteConfig.url}/insights/${article.slug}`,
    lastModified: new Date(article.updatedAt).toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...industryRoutes,
    ...caseStudyRoutes,
    ...articleRoutes,
  ];
}
