import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectShowcaseVisual } from "@/components/portfolio/ProjectShowcaseVisual";
import { projects } from "@/content/projects";

export const metadata = buildMetadata({
  title: "Case Studies & Visual Showcases | TechbyHIT",
  description:
    "Explore desktop, mobile, e-commerce, B2B industrial, and healthcare digital showcases crafted by TechbyHIT.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Case Studies" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#695ce6]">
            Case Studies &amp; Concept Showcases
          </p>
          <h1 className="mt-3 max-w-4xl">
            Realistic digital experiences across desktop and mobile.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Inspect complete website designs, online storefronts, corporate business portals,
            and healthcare booking flows prepared honestly for Indian businesses.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-12 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} className="group flex flex-col justify-between">
              <div>
                <Link href={`/case-studies/${project.slug}`} className="block">
                  <ProjectShowcaseVisual project={project} variant="cover" />
                </Link>

                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                  <span className="text-[#695ce6]">{project.category}</span>
                  <span className="text-[#9b9da2]">/</span>
                  <span className="text-[#5c6068]">{project.label}</span>
                </div>

                <h2 className="mt-2 text-2xl text-[#222329]">
                  <Link
                    href={`/case-studies/${project.slug}`}
                    className="transition-colors hover:text-[#695ce6]"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[#5c6068]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                <Link
                  href={`/case-studies/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#222329] hover:text-[#695ce6]"
                >
                  <span>View Project</span>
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
