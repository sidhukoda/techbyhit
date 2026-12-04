import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { solutions } from "@/content/solutions";
import { services } from "@/content/services";

export const metadata = buildMetadata({
  title: "Business Solutions by Objective | TechbyHIT India",
  description:
    "Not sure which technical service you need? Explore TechbyHIT solutions organized by real business goals: launching online, generating leads, building an MVP, or automating workflows.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Solutions" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Solutions by Business Objective
          </p>
          <h1 className="mt-3 max-w-4xl">
            Start from your business goal, not a list of technical buzzwords.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Choose what your company is trying to accomplish in India right now to see
            the practical combination of design, engineering, and marketing we recommend.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-8 md:grid-cols-2">
          {solutions.map((sol, idx) => {
            const matched = services.filter((s) =>
              sol.recommendedServiceSlugs.includes(s.slug)
            );
            return (
              <article
                key={sol.slug}
                className={`group flex flex-col justify-between rounded-[22px] border p-8 shadow-[0_10px_28px_rgba(15,23,42,0.045)] transition-all hover:border-[#7dd3fc] hover:shadow-[0_18px_36px_rgba(0,112,243,0.08)] ${
                  idx % 2 === 0
                    ? "border-[#d5e6f8] bg-gradient-to-b from-[#ffffff] to-[#f1f7fe]"
                    : "border-[#dce5f0] bg-gradient-to-b from-[#ffffff] to-[#f3f6fb]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        idx % 2 === 0
                          ? "bg-[#e0f2fe] text-[#0070f3]"
                          : "bg-[#e6edf7] text-[#0f172a]"
                      }`}
                    >
                      OBJECTIVE 0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {sol.timelineEstimate}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl text-[#0f172a]">
                    <Link
                      href={`/solutions/${sol.slug}`}
                      className="transition-colors hover:text-[#0070f3]"
                    >
                      {sol.objective}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {sol.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {matched.map((m) => (
                      <Link
                        key={m.slug}
                        href={`/services/${m.slug}`}
                        className="rounded-full border border-[#dce6f2] bg-white/95 px-3 py-1 text-xs font-medium text-[#0f172a] hover:border-[#0070f3] hover:text-[#0070f3]"
                      >
                        {m.shortTitle}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mt-6 border-t border-[#dce6f2] pt-4">
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="flex w-full items-center justify-between text-sm font-semibold text-[#0f172a] transition-colors hover:text-[#0070f3]"
                  >
                    <span>See recommended roadmap</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d5e6f8] bg-[#eff6ff] text-[#0f172a] transition-colors group-hover:border-[#0070f3] group-hover:bg-[#0070f3] group-hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
