import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectEstimator } from "@/components/sections/ProjectEstimator";

export const metadata = buildMetadata({
  title: "Technology & Marketing Pricing Guide in India (INR) | TechbyHIT",
  description:
    "Transparent INR pricing considerations for website development, mobile apps, custom software, SEO, Google Ads, Meta Ads, e-commerce, and maintenance in India.",
  path: "/pricing",
});

const COST_GUIDES = [
  {
    title: "Website Development Cost in India",
    range: "₹35,000 to ₹1,50,000+",
    drivers: "Page count, custom UI/UX design, Next.js interactive features, 3D visuals, and content scope.",
    note: "Domain registration and cloud hosting remain under your own business billing.",
    href: "/services/website-development",
  },
  {
    title: "Mobile App Development Cost in India",
    range: "₹1,50,000 to ₹3,50,000+",
    drivers: "PWA vs React Native/Flutter, user roles, payments, maps, notifications, and backend APIs.",
    note: "Apple Developer & Google Play fees are paid directly to Apple/Google under your account.",
    href: "/services/mobile-app-development",
  },
  {
    title: "Custom Software & SaaS Cost",
    range: "₹1,25,000+",
    drivers: "Discovery complexity, database modeling, third-party integrations, and role-based workflows.",
    note: "Scoped cleanly after discovery workshops into Phase 1 MVP and Phase 2 milestones.",
    href: "/services/software-development",
  },
  {
    title: "E-Commerce Website Cost",
    range: "₹65,000 to ₹1,80,000+",
    drivers: "Catalog size, variant structure, UPI/COD gateway hooks, GST/shipping logic, and SEO.",
    note: "Payment gateway transaction percentages are billed directly by Razorpay/Cashfree.",
    href: "/services/ecommerce-development",
  },
  {
    title: "SEO Services Cost in India",
    range: "₹18,000+ / month",
    drivers: "Market competitiveness, technical remediation backlog, local vs national scope, and content volume.",
    note: "One-time technical SEO audits start from ₹20,000.",
    href: "/services/search-engine-optimization",
  },
  {
    title: "Google Ads & Meta Ads Pricing",
    range: "₹15,000+ / month management",
    drivers: "Number of platforms, creative testing velocity, landing page scope, and reporting depth.",
    note: "Advertising spend is paid directly by you to Google or Meta and is separate from agency fees.",
    href: "/services/google-ads",
  },
  {
    title: "Website Maintenance Pricing",
    range: "₹6,000+ / month",
    drivers: "Update frequency, dependency patching, uptime/error monitoring, and content additions.",
    note: "No forced annual lock-in; scoped by actual care requirements.",
    href: "/services/website-maintenance",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing Guide", path: "/pricing" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Pricing Guide" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Transparent INR Guidance
          </p>
          <h1 className="mt-3 max-w-4xl">
            Realistic technology and digital marketing pricing for India.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            We separate agency engineering/management fees from third-party hosting,
            domain, and media ad spend so you always know where every rupee goes.
          </p>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-site divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {COST_GUIDES.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-6 py-7 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-4">
                <h2 className="text-xl md:text-2xl">{item.title}</h2>
                <p className="mt-1 text-xs font-medium text-sm text-[var(--color-accent)]">
                  {item.range}
                </p>
              </div>
              <div className="space-y-1.5 text-sm lg:col-span-6">
                <p className="text-[var(--color-ink)]">
                  <strong>Key cost drivers:</strong> {item.drivers}
                </p>
                <p className="text-[var(--color-muted)]">{item.note}</p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] hover:underline"
                >
                  <span>Service details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <div className="mb-8 max-w-2xl">
            <h2>Configure an indicative INR scope</h2>
            <p className="mt-2 text-base text-[var(--color-muted)]">
              Select modules below and send your exact scope directly to our team for a
              written proposal.
            </p>
          </div>
          <ProjectEstimator />
        </div>
      </section>
    </>
  );
}
