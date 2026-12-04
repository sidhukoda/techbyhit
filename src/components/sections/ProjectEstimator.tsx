"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

interface ProjectTypeOption {
  id: string;
  label: string;
  serviceOption: string;
  minInr: number;
  maxInr: number;
  weeks: string;
  baseDeliverables: string[];
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: "company-website",
    label: "Business Website",
    serviceOption: "Website Development",
    minInr: 35000,
    maxInr: 65000,
    weeks: "3 to 4 weeks",
    baseDeliverables: [
      "5 to 10 custom responsive pages in Next.js",
      "Technical SEO & JSON-LD structured data",
      "Validated enquiry form + WhatsApp integration",
    ],
  },
  {
    id: "ui-ux",
    label: "UI/UX & Design System",
    serviceOption: "Website Design & UI/UX",
    minInr: 30000,
    maxInr: 60000,
    weeks: "2 to 3 weeks",
    baseDeliverables: [
      "User journey flowcharts & information architecture",
      "Mobile + desktop wireframes & Figma prototype",
      "Reusable design tokens & component specs",
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce Storefront",
    serviceOption: "E-Commerce Development",
    minInr: 65000,
    maxInr: 140000,
    weeks: "5 to 7 weeks",
    baseDeliverables: [
      "Fast mobile-first catalog & category templates",
      "Indian payment gateway integration guidance",
      "Clean canonical rules & product schema",
    ],
  },
  {
    id: "web-app",
    label: "Custom Web App / SaaS",
    serviceOption: "Custom Web Application",
    minInr: 125000,
    maxInr: 280000,
    weeks: "6 to 10 weeks",
    baseDeliverables: [
      "Product discovery workshop & data modeling",
      "Role-based workflows & Node.js APIs",
      "Automated Playwright E2E test suite",
    ],
  },
  {
    id: "seo-growth",
    label: "SEO & Growth Retainer",
    serviceOption: "Search Engine Optimization (SEO)",
    minInr: 18000,
    maxInr: 40000,
    weeks: "Monthly retainer",
    baseDeliverables: [
      "India keyword-to-page search intent mapping",
      "Technical SEO fixes & Search Console tracking",
      "Monthly performance & enquiry reporting",
    ],
  },
];

const ADDONS = [
  { id: "discovery", label: "Deep Discovery & Wireframe Sprint", addMin: 12000, addMax: 20000 },
  { id: "seo-pack", label: "Technical & Local SEO Architecture", addMin: 15000, addMax: 25000 },
  { id: "3d-visual", label: "Interactive 3D Product / Architecture View", addMin: 20000, addMax: 35000 },
  { id: "content", label: "6-Article India SEO Content Starter", addMin: 15000, addMax: 25000 },
];

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function mapToBudgetRange(min: number): string {
  if (min < 25000) return "Under ₹25,000";
  if (min < 60000) return "₹25,000 - ₹60,000";
  if (min < 150000) return "₹60,000 - ₹1,50,000";
  if (min < 350000) return "₹1,50,000 - ₹3,50,000";
  return "₹3,50,000+";
}

export function ProjectEstimator() {
  const [selectedTypeId, setSelectedTypeId] = useState<string>("company-website");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["seo-pack"]);
  const [pace, setPace] = useState<"standard" | "accelerated">("standard");

  const projectType =
    PROJECT_TYPES.find((p) => p.id === selectedTypeId) ?? PROJECT_TYPES[0]!;

  const estimate = useMemo(() => {
    const addonMin = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, a) => sum + a.addMin,
      0
    );
    const addonMax = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
      (sum, a) => sum + a.addMax,
      0
    );
    const paceFactor = pace === "accelerated" ? 1.15 : 1;
    const min = Math.round((projectType.minInr + addonMin) * paceFactor);
    const max = Math.round((projectType.maxInr + addonMax) * paceFactor);
    return {
      min,
      max,
      budgetBracket: mapToBudgetRange(min),
    };
  }, [projectType, selectedAddons, pace]);

  function toggleAddon(id: string) {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const chosenAddonLabels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
    (a) => a.label
  );
  const contactHref = `/contact?service=${encodeURIComponent(
    projectType.serviceOption
  )}&budget=${encodeURIComponent(estimate.budgetBracket)}&scope=${encodeURIComponent(
    `${projectType.label} (${pace})${
      chosenAddonLabels.length > 0 ? ` + ${chosenAddonLabels.join(", ")}` : ""
    }`
  )}`;

  return (
    <div className="grid grid-cols-1 gap-8 border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-10 lg:grid-cols-12">
      {/* Left Configuration */}
      <div className="space-y-8 lg:col-span-7">
        <div>
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            01 / Project Type
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {PROJECT_TYPES.map((type) => {
              const active = type.id === projectType.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedTypeId(type.id)}
                  aria-pressed={active}
                  className={`rounded-[6px] border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? "border-[#222329] bg-[#222329] text-white"
                      : "border-[#dcdde1] bg-white text-[#222329] hover:border-[#222329]"
                  }`}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            02 / Optional Capabilities
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ADDONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  aria-pressed={checked}
                  className={`flex items-center justify-between gap-3 border px-4 py-3 text-left text-sm transition-colors ${
                    checked
                      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-ink)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-ink)]"
                  }`}
                >
                  <span>{addon.label}</span>
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? "border-[#222329] bg-[#222329] text-white"
                        : "border-black/20 bg-white"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            03 / Delivery Pace
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPace("standard")}
              aria-pressed={pace === "standard"}
              className={`rounded-[6px] border px-4 py-2.5 text-sm font-medium transition-colors ${
                pace === "standard"
                  ? "border-[#222329] bg-[#222329] text-white"
                  : "border-[#dcdde1] bg-white text-[#222329]"
              }`}
            >
              Standard Schedule ({projectType.weeks})
            </button>
            <button
              type="button"
              onClick={() => setPace("accelerated")}
              aria-pressed={pace === "accelerated"}
              className={`rounded-[6px] border px-4 py-2.5 text-sm font-medium transition-colors ${
                pace === "accelerated"
                  ? "border-[#222329] bg-[#222329] text-white"
                  : "border-[#dcdde1] bg-white text-[#222329]"
              }`}
            >
              Priority Sprint
            </button>
          </div>
        </div>
      </div>

      {/* Right Indicative Summary */}
      <div className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-paper)] p-6 md:p-8 lg:col-span-5">
        <div>
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-muted)]">
            Indicative Planning Range (INR)
          </p>
          <p className="mt-3 font-[var(--font-tech)] text-3xl font-semibold tracking-tight text-[var(--color-ink)] tabular-nums md:text-4xl">
            {formatInr(estimate.min)} – {formatInr(estimate.max)}
          </p>
          <p className="mt-2 text-xs text-[var(--color-muted)]">
            Estimated timeline: {projectType.weeks}
            {projectType.id === "seo-growth" ? " (indicative monthly scope)" : " (indicative project scope)"}
          </p>

          <div className="mt-6 border-t border-[var(--color-border)] pt-5">
            <p className="text-xs font-medium text-xs uppercase text-[var(--color-ink)]">
              Included Core Deliverables
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink)]">
              {projectType.baseDeliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
              {chosenAddonLabels.map((label) => (
                <li key={label} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--color-border)] pt-5">
          <Link
            href={contactHref}
            className="btn-liquid-primary w-full px-5 py-3.5 text-sm font-medium"
          >
            <span>Send This Scope to TechbyHIT</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="mt-3 text-xs text-[var(--color-muted)]">
            This is a planning estimate, not a binding quote. Final pricing is confirmed
            in writing after requirement discovery.
          </p>
        </div>
      </div>
    </div>
  );
}
