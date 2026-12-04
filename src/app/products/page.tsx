import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { internalProducts } from "@/data/home";

export const metadata = buildMetadata({
  title: "Planning Tools & Interactive Showcases | TechbyHIT",
  description:
    "Explore TechbyHIT's interactive INR project scope planner, layout previewer, and business demo portals.",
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
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0070f3]">
            Tools &amp; Interactive Previews
          </p>
          <h1 className="mt-3 max-w-4xl">
            Interactive tools built to help businesses plan with confidence.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Try our project cost estimator, visual layout previews, and sample sector
            demos to understand scope, timelines, and quality before starting.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-3">
          {internalProducts.map((prod, idx) => (
            <article
              key={prod.title}
              className={`flex flex-col justify-between rounded-[22px] border p-8 shadow-[0_10px_28px_rgba(15,23,42,0.04)] ${
                idx % 2 === 0
                  ? "border-[#d5e6f8] bg-gradient-to-b from-[#ffffff] to-[#f4f8ff]"
                  : "border-[#fde6c8] bg-gradient-to-b from-[#ffffff] to-[#fff9f2]"
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    idx % 2 === 0
                      ? "bg-[#e0f2fe] text-[#0070f3]"
                      : "bg-[#ffedd5] text-[#c2410c]"
                  }`}
                >
                  {prod.label}
                </span>
                <h2 className="mt-4 text-2xl text-[#0f172a]">{prod.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  <strong className="text-[#0f172a]">Purpose:</strong>{" "}
                  {prod.whyCreated}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  <strong className="text-[#0f172a]">How it helps:</strong>{" "}
                  {prod.howItWorks}
                </p>
              </div>
              <div className="mt-6 border-t border-[#dce6f2] pt-5">
                <p className="text-xs font-medium text-[#475569]">
                  {prod.availability} · {prod.technologies.join(" · ")}
                </p>
                <Link
                  href={prod.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0070f3] hover:underline"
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
