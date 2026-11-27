import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { technologies } from "@/data/home";

export const metadata = buildMetadata({
  title: "Technologies We Use | Next.js, React, TypeScript & Node.js | TechbyHIT",
  description:
    "Explore the modern web technologies TechbyHIT uses to build fast, search-friendly websites for Indian businesses: Next.js, React, TypeScript, Tailwind CSS, Zod, and Playwright.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Technologies", path: "/technologies" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Technologies" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
            Technologies
          </p>
          <h1 className="mt-3 max-w-4xl">
            A modern stack chosen for speed, reliability, and search visibility.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Every technology we adopt is selected for measurable business outcomes:
            faster mobile loading on Indian 4G networks, strong Google indexation, and
            maintainable codebases.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-8 md:grid-cols-2">
          {technologies.map((tech, idx) => (
            <div
              key={tech.name}
              className={`rounded-[20px] border p-8 shadow-[0_10px_28px_rgba(42,36,72,0.04)] ${
                idx % 2 === 0
                  ? "border-[#f2e4df] bg-gradient-to-b from-[#fffdfb] to-[#fff7f4]"
                  : "border-[#eae7f4] bg-gradient-to-b from-[#fcfbff] to-[#f6f4fe]"
              }`}
            >
              <p
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  idx % 2 === 0
                    ? "bg-[#fdece7] text-[#ea6c4c]"
                    : "bg-[#efedff] text-[#6255d8]"
                }`}
              >
                {tech.category}
              </p>
              <h2 className="mt-3 text-2xl text-[#201e2b]">{tech.name}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#5a576c]">
                {tech.businessBenefit}
              </p>
              <div className="mt-5 border-t border-[#eae7f4] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5a576c]">
                  Best suited for
                </p>
                <p className="mt-1.5 text-sm text-[#201e2b]">
                  {tech.useCases.join(" · ")}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="container-site mt-14">
          <Link
            href="/contact"
            className="btn-liquid-primary px-6 py-3.5 text-base font-medium"
          >
            <span>Discuss Your Technical Requirements</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
