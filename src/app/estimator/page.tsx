import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectEstimator } from "@/components/sections/ProjectEstimator";

export const metadata = buildMetadata({
  title: "Website & App Cost Estimator (INR) | TechbyHIT India",
  description:
    "Plan your website, UI/UX design, e-commerce storefront, or custom web application scope and indicative INR budget with TechbyHIT.",
  path: "/estimator",
});

export default function EstimatorPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Scope Estimator", path: "/estimator" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Scope Estimator" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Interactive Planning Tool
          </p>
          <h1 className="mt-3 max-w-4xl">
            Estimate your project scope and indicative INR range.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Select your project category, optional engineering or SEO modules, and
            preferred timeline to see typical deliverables and planning brackets in INR.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <ProjectEstimator />
        </div>
      </section>
    </>
  );
}
