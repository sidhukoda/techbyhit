import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { technologies } from "@/data/home";

export const metadata = buildMetadata({
  title: "Platforms & Capabilities | Speed, Security & Growth | TechbyHIT",
  description:
    "Explore the reliable, modern web platforms and tools TechbyHIT uses to build fast, search-friendly websites and business systems.",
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
              className={`rounded-[22px] border p-8 shadow-[0_10px_28px_rgba(15,23,42,0.045)] ${
                idx % 2 === 0
                  ? "border-[#d5e6f8] bg-gradient-to-b from-[#ffffff] to-[#f1f7fe]"
                  : "border-[#dce5f0] bg-gradient-to-b from-[#ffffff] to-[#f3f6fb]"
              }`}
            >
              <p
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  idx % 2 === 0
                    ? "bg-[#e0f2fe] text-[#0070f3]"
                    : "bg-[#e6edf7] text-[#0f172a]"
                }`}
              >
                {tech.category}
              </p>
              <h2 className="mt-3 text-2xl text-[#0f172a]">{tech.name}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {tech.businessBenefit}
              </p>
              <div className="mt-5 border-t border-[#dce6f2] pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Best suited for
                </p>
                <p className="mt-1.5 text-sm text-[#0f172a]">
                  {tech.useCases.join(" · ")}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="container-site mt-14">
          <Link
            href="/contact"
            className="btn-liquid-primary rounded-full px-7 py-3.5 text-base font-semibold"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
