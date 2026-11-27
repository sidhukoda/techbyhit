import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import { getServiceBySlug, services } from "@/content/services";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ServiceVisualPanel } from "@/components/sections/ServiceVisualPanel";
import { ProjectShowcaseVisual } from "@/components/portfolio/ProjectShowcaseVisual";
import { ExplodedWebArchitecture } from "@/components/sections/ExplodedWebArchitecture";
import { DesignLaboratory } from "@/components/sections/DesignLaboratory";
import { MonitoringDemoPanel } from "@/components/sections/MonitoringDemoPanel";
import { MarketingEcosystemPanel } from "@/components/sections/MarketingEcosystemPanel";
import { GoogleAdsConceptPreview } from "@/components/sections/GoogleAdsConceptPreview";
import { MetaAdsConceptPreview } from "@/components/sections/MetaAdsConceptPreview";
import { SeoDiscoveryDiagram } from "@/components/sections/SeoDiscoveryDiagram";
import { MobileAppShowcase } from "@/components/sections/MobileAppShowcase";
import {
  AutomationWorkflowDiagram,
  CloudTopologyDiagram,
} from "@/components/sections/AutomationCloudDiagrams";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildMetadata({
      title: "Service Not Found | TechbyHIT",
      description: "Requested service page was not found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = services.filter((s) => service.relatedSlugs.includes(s.slug));
  const isWeb =
    slug === "website-development" ||
    slug === "nextjs-development" ||
    slug === "website-redesign" ||
    slug === "website-maintenance";
  const featuredProject =
    slug === "ecommerce-development"
      ? projects.find((p) => p.slug === "indian-d2c-storefront-blueprint") ?? projects[1]!
      : slug.includes("seo")
        ? projects.find((p) => p.slug === "local-healthcare-clinic-web") ?? projects[3]!
        : slug === "digital-marketing" || slug === "google-ads" || slug === "meta-ads"
          ? projects.find((p) => p.slug === "b2b-msme-lead-portal") ?? projects[2]!
          : projects[0]!;
  const isMobile = slug === "mobile-app-development";
  const isDesign = slug === "ui-ux-design" || slug === "branding-design";
  const isSeo = slug.includes("seo");
  const isGoogleAds = slug === "google-ads" || slug === "ppc-performance-marketing";
  const isMetaAds = slug === "meta-ads";
  const isMonitoring = slug === "monitoring-intelligence" || slug === "analytics-tracking";
  const isMarketingHub = slug === "digital-marketing";
  const isAutomation =
    slug === "business-automation" ||
    slug === "ai-solutions" ||
    slug === "email-whatsapp-marketing";
  const isCloud = slug === "cloud-devops" || slug === "website-security";

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          description: service.seoDescription,
          path: `/services/${service.slug}`,
          serviceType: service.title,
        })}
      />

      {/* Hero */}
      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: service.shortTitle },
            ]}
          />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[var(--color-accent)]">
                {service.title}
              </p>
              <h1 className="mt-3">{service.heroHeadline}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
                {service.heroSubheadline}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                  className="inline-flex items-center bg-[var(--color-accent)] px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  Start a project
                </Link>
                <Link
                  href="/estimator"
                  className="border-b border-[var(--color-ink)] pb-0.5 text-base font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Estimate INR scope
                </Link>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <ServiceVisualPanel slug={service.slug} />
              <div className="border-t border-[var(--color-border)] pt-5">
                <p className="text-xs text-[var(--color-muted)]">Indicative INR investment</p>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-ink)]">
                  {service.pricingNote}
                </p>
                <p className="mt-4 text-xs text-[var(--color-muted)]">
                  Core tools: {service.technologies.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discipline-Specific Visual Composition */}
      {(isWeb ||
        isMobile ||
        isDesign ||
        isSeo ||
        isGoogleAds ||
        isMetaAds ||
        isMonitoring ||
        isMarketingHub ||
        isAutomation ||
        isCloud) && (
        <section className="section-pad border-b border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="container-site space-y-12">
            {isWeb && <ExplodedWebArchitecture />}
            {isMobile && <MobileAppShowcase />}
            {isDesign && <DesignLaboratory />}
            {isSeo && <SeoDiscoveryDiagram />}
            {isGoogleAds && <GoogleAdsConceptPreview />}
            {isMetaAds && <MetaAdsConceptPreview />}
            {isMonitoring && <MonitoringDemoPanel />}
            {isMarketingHub && <MarketingEcosystemPanel />}
            {isAutomation && <AutomationWorkflowDiagram />}
            {isCloud && <CloudTopologyDiagram />}
          </div>
        </section>
      )}

      {/* Included Subservices */}
      {service.subServices && service.subServices.length > 0 && (
        <section className="border-b border-[var(--color-border)] bg-[var(--color-warm)] py-14">
          <div className="container-site">
            <h2 className="text-2xl md:text-3xl">What this service covers</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {service.subServices.map((sub) => (
                <p
                  key={sub}
                  className="border-t border-[var(--color-border-strong)] pt-3 text-sm font-medium text-[var(--color-ink)]"
                >
                  {sub}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Problems & Deliverables */}
      <section className="section-pad border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2>Challenges we solve</h2>
            <ul className="mt-6 space-y-4">
              {service.problemsSolved.map((problem) => (
                <li
                  key={problem}
                  className="border-l-2 border-[var(--color-border-strong)] pl-4 text-base leading-relaxed text-[var(--color-muted)]"
                >
                  {problem}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2>Scope and deliverables</h2>
            <ul className="mt-6 space-y-3">
              {service.scope.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[var(--color-ink)]">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-[var(--color-border)] pt-6">
              <h3 className="text-lg">What you receive</h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
                {service.deliverables.map((del) => (
                  <li key={del}>• {del}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Explained (where applicable) */}
      {service.metricsExplained && service.metricsExplained.length > 0 && (
        <section className="border-b border-[var(--color-border)] bg-[var(--color-dark-bg)] py-16 text-white">
          <div className="container-site">
            <h2 className="text-2xl text-white md:text-3xl">
              How performance is evaluated
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {service.metricsExplained.map((m) => (
                <div key={m.name} className="border-t border-[var(--color-dark-border)] pt-4">
                  <p className="text-sm font-medium text-[var(--color-warm-accent)]">{m.name}</p>
                  <p className="mt-2 text-sm text-neutral-300">{m.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Methodology */}
      <section className="section-pad border-b border-[var(--color-border)]">
        <div className="container-site">
          <h2 className="mb-10">How we work on {service.shortTitle}</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, i) => (
              <div key={step.title} className="border-t border-[var(--color-border-strong)] pt-4">
                <span className="text-xs text-[var(--color-muted)]">Step 0{i + 1}</span>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reference Builds & Visual Showcase */}
      <section className="section-pad border-b border-[var(--color-border)] bg-[var(--color-warm)]">
        <div className="container-site space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2>See how this looks in real client work</h2>
            <Link
              href="/work"
              className="text-sm font-medium text-[#695ce6] hover:underline"
            >
              View all work
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Link href={`/case-studies/${featuredProject.slug}`} className="group block">
                <ProjectShowcaseVisual project={featuredProject} variant="cover" />
              </Link>
            </div>
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#695ce6]">
                {featuredProject.label} · {featuredProject.category}
              </p>
              <h3 className="text-2xl text-[#222329]">{featuredProject.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {featuredProject.summary}
              </p>
              <Link
                href={`/case-studies/${featuredProject.slug}`}
                className="inline-block border-b border-[#222329] pb-0.5 text-sm font-semibold text-[#222329] hover:border-[#695ce6] hover:text-[#695ce6]"
              >
                Explore Project Visuals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-pad border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2>Questions about {service.shortTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-pad">
        <div className="container-site">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2>Related services</h2>
            <Link
              href="/contact"
              className="text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              Discuss your project
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="border-t border-[var(--color-border-strong)] pt-4 transition-colors hover:border-[var(--color-ink)]"
              >
                <h3 className="text-xl">{rel.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {rel.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
