import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { projects } from "@/content/projects";

export const metadata = buildMetadata({
  title: "Our Work & Reference Architectures | TechbyHIT",
  description:
    "Explore TechbyHIT internal builds and concept demonstrations across Next.js web development, D2C e-commerce, B2B MSME portals, and local SEO.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/work" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Our Work" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0070f3]">
            Our Portfolio &amp; Concept Showcases
          </p>
          <h1 className="mt-3 max-w-4xl">
            Digital products and tailored experiences built around real business goals.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Every item is clearly labelled as an internal platform build, reference model,
            or concept demonstration so you can review design quality across desktop and
            mobile screens with complete transparency.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <WorkGallery projects={projects} />
        </div>
      </section>
    </>
  );
}
