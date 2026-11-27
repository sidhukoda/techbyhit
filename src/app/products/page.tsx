import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { internalProducts } from "@/data/home";

export const metadata = buildMetadata({
  title: "Internal Products & Technical Experiments | TechbyHIT",
  description:
    "Explore TechbyHIT's internal planning tools, design laboratory, and open WebGL + Next.js reference architecture, clearly separated from paid client work.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Internal Products & Experiments
          </p>
          <h1 className="mt-3 max-w-4xl">
            Tools and architecture experiments built in-house at TechbyHIT.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            We build practical tools to make project estimation, UI/UX evaluation, and
            fast WebGL + SEO engineering transparent for Indian businesses.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-3">
          {internalProducts.map((prod) => (
            <article
              key={prod.title}
              className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-8"
            >
              <div>
                <span className="inline-block bg-[var(--color-warm)] px-2.5 py-0.5 text-xs font-medium text-xs uppercase text-[var(--color-ink)]">
                  {prod.label}
                </span>
                <h2 className="mt-4 text-2xl">{prod.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  <strong className="text-[var(--color-ink)]">Problem addressed:</strong>{" "}
                  {prod.whyCreated}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  <strong className="text-[var(--color-ink)]">How it works:</strong>{" "}
                  {prod.howItWorks}
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                <p className="text-xs font-medium text-xs text-[var(--color-muted)]">
                  {prod.availability} · {prod.technologies.join(" · ")}
                </p>
                <Link
                  href={prod.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:underline"
                >
                  <span>{prod.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
