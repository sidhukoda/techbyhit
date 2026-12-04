import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { getProjectBySlug, projects } from "@/content/projects";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectShowcaseVisual } from "@/components/portfolio/ProjectShowcaseVisual";

const RELATED_SERVICE_SLUGS: Record<string, string[]> = {
  "techbyhit-platform-rebuild": [
    "website-development",
    "ui-ux-design",
    "search-engine-optimization",
  ],
  "indian-d2c-storefront-blueprint": [
    "ecommerce-development",
    "branding-design",
    "meta-ads",
  ],
  "b2b-msme-lead-portal": [
    "search-engine-optimization",
    "website-development",
    "google-ads",
  ],
  "local-healthcare-clinic-web": [
    "local-seo",
    "ui-ux-design",
    "website-development",
  ],
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildMetadata({
      title: "Project Not Found | TechbyHIT",
      description: "Requested project showcase was not found.",
      path: `/case-studies/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${project.title} | Project Showcase | TechbyHIT`,
    description: project.summary,
    path: `/case-studies/${project.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const matchedSlugs = RELATED_SERVICE_SLUGS[project.slug] ?? [
    "website-development",
    "ui-ux-design",
    "search-engine-optimization",
  ];
  const relatedServices = services.filter((s) => matchedSlugs.includes(s.slug));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: project.title, path: `/case-studies/${project.slug}` },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: "Case Studies", href: "/case-studies" },
              { label: project.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
            <span className="border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2.5 py-1 text-[#0f172a]">
              {project.label}
            </span>
            <span className="text-[#0070f3]">{project.category}</span>
            {project.deviceSummary && (
              <span className="text-[#5c6068]">{project.deviceSummary}</span>
            )}
          </div>
          <h1 className="mt-4 max-w-4xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--color-muted)]">
            {project.summary}
          </p>

          {/* Interactive Multi-Device Project Cover & Screens */}
          <div className="mt-10">
            <ProjectShowcaseVisual project={project} variant="detail" />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site max-w-5xl space-y-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <h2 className="text-xl text-[#222329]">Customer Challenge</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                {project.problem}
              </p>
              {project.clientRequirements && (
                <ul className="mt-5 space-y-2.5 border-t border-[var(--color-border)] pt-4 text-sm text-[#222329]">
                  {project.clientRequirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0070f3]"
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
              <h2 className="text-xl text-[#222329]">Solution Provided</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
                {project.customerSolution ?? project.solution}
              </p>
              <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#62666e]">
                  Purpose &amp; Notes
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#444850]">
                  {project.architectureNotes}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl text-[#222329]">Key Value for Customers</h2>
              <ul className="mt-4 space-y-3">
                {project.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0070f3]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl text-[#0f172a]">What Was Included</h2>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0284c7]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Services */}
          <div className="border-t border-[var(--color-border-strong)] pt-10">
            <h2 className="text-2xl text-[#0f172a]">Related Services Used Here</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="rounded-[18px] border border-[var(--color-border)] bg-white p-5 transition-colors hover:border-[#0070f3]"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                    {svc.shortTitle}
                  </p>
                  <h3 className="mt-2 text-lg text-[#0f172a]">{svc.title}</h3>
                  <p className="mt-2 text-sm text-[#475569]">{svc.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[var(--color-border)] pt-8">
            <Link
              href={`/contact?service=${encodeURIComponent(project.category)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b1324] px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#0070f3]"
            >
              <span>Start a Similar Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="border-b border-[#0f172a] pb-0.5 text-sm font-semibold text-[#0f172a] hover:border-[#0070f3] hover:text-[#0070f3]"
            >
              Back to All Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
