import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { articles } from "@/content/articles";

export const metadata = buildMetadata({
  title: "Resources, Guides & Planning Tools | TechbyHIT",
  description:
    "Practical planning resources for Indian businesses: INR scope estimator, cost guides, technical SEO checklists, GA4 tracking guides, and UI/UX Design Lab.",
  path: "/resources",
});

const PLANNING_TOOLS = [
  {
    title: "Interactive Scope & INR Estimator",
    description:
      "Configure website, app, e-commerce, SEO, or 3D modules to estimate planning budgets in INR.",
    href: "/estimator",
    label: "Open Estimator",
  },
  {
    title: "India Pricing & Cost Guide",
    description:
      "Detailed INR ranges and cost drivers across websites, mobile apps, software, SEO, Google Ads, and Meta Ads.",
    href: "/pricing",
    label: "View Pricing Guide",
  },
  {
    title: "UI/UX Design Laboratory",
    description:
      "Compare low-fidelity wireframes with finished design tokens and fluid typography scales.",
    href: "/services/ui-ux-design#design-lab",
    label: "Explore Design Lab",
  },
  {
    title: "6-Layer Web Architecture Explorer",
    description:
      "Inspect how UI, React, Next.js, Node.js APIs, data, and hosting work together.",
    href: "/services/website-development#architecture",
    label: "Inspect Architecture",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Resources" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Knowledge & Planning Hub
          </p>
          <h1 className="mt-3 max-w-4xl">
            Tools and guides for smarter digital decisions in India.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Explore interactive planning tools alongside practical articles on website
            engineering, mobile apps, ads, and analytics.
          </p>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-site">
          <h2 className="mb-8 text-2xl md:text-3xl">Interactive Tools & Guides</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PLANNING_TOOLS.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-paper)] p-7 transition-colors hover:border-[var(--color-ink)]"
              >
                <div>
                  <h3 className="text-xl">{tool.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)]">
                  <span>{tool.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-2xl md:text-3xl">Latest Insights Articles</h2>
            <Link
              href="/insights"
              className="text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              View all {articles.length} guides
            </Link>
          </div>
          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {articles.slice(0, 6).map((article) => (
              <div
                key={article.slug}
                className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-xs font-medium text-[11px] uppercase text-[var(--color-accent)]">
                    {article.category}
                  </span>
                  <h3 className="mt-1 text-lg">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:text-[var(--color-accent)]"
                    >
                      {article.title}
                    </Link>
                  </h3>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="shrink-0 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                >
                  Read guide
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
