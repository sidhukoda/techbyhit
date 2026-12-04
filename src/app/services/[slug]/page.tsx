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
      : slug.includes("seo") || slug.includes("content") || slug.includes("social")
        ? projects.find((p) => p.slug === "local-healthcare-clinic-web") ?? projects[3]!
        : slug === "digital-marketing" ||
            slug === "google-ads" ||
            slug === "meta-ads" ||
            slug.includes("ppc") ||
            slug.includes("automation") ||
            slug.includes("conversion")
          ? projects.find((p) => p.slug === "b2b-msme-lead-portal") ?? projects[2]!
          : projects.find((p) => p.slug === "education-campus-portal") ?? projects[0]!;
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
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                  className="btn-liquid-primary rounded-full px-6 py-3.5 text-base font-semibold"
                >
                  Start a project
                </Link>
                <Link
                  href="/estimator"
                  className="inline-flex items-center rounded-full border border-[#cbd5e1] bg-white px-6 py-3.5 text-base font-semibold text-[#0f172a] transition-colors hover:border-[#0070f3] hover:text-[#0070f3]"
                >
                  Estimate INR scope
                </Link>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <ServiceVisualPanel slug={service.slug} />
              <div className="rounded-[18px] border border-[#dce6f2] bg-white p-5 shadow-[0_8px_20px_rgba(15,23,42,0.03)]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                  Indicative INR Investment
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#0f172a]">
                  {service.pricingNote}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                  Designed for fast mobile speeds, reliable enquiries, and straightforward account ownership.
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

      {/* Key Business Value & Ideal Fit (Every Service Page) */}
      <section className="section-pad border-b border-[var(--color-border)] bg-white">
        <div className="container-site space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0070f3]">
              Why Choose {service.shortTitle}
            </p>
            <h2 className="mt-2 text-2xl text-[#0f172a] md:text-4xl">
              Practical business value, clear delivery, and steady support.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[22px] border border-[#e2e8f0] bg-white p-7 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
              <span className="inline-flex rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#0066e6]">
                01 · Who It Fits
              </span>
              <h3 className="mt-4 text-xl text-[#0f172a]">
                Tailored Around Real Buyer Habits
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Ideal for Indian startups, growing SMEs, clinics, online brands, and
                service teams looking for clarity, trust, and steady daily enquiries across
                phones and desktops.
              </p>
            </div>

            <div className="rounded-[22px] border border-[#e2e8f0] bg-white p-7 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
              <span className="inline-flex rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#0066e6]">
                02 · Business Impact
              </span>
              <h3 className="mt-4 text-xl text-[#0f172a]">
                Built for Speed &amp; Conversion
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {service.heroHeadline} Every element focuses on helping visitors understand
                your offer within seconds and take an easy next step.
              </p>
            </div>

            <div className="rounded-[22px] border border-[#e2e8f0] bg-white p-7 shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
              <span className="inline-flex rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#0066e6]">
                03 · Ready to Begin
              </span>
              <h3 className="mt-4 text-xl text-[#0f172a]">
                Clear Handover &amp; Full Ownership
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Share your goals, any existing website or product notes, and your target
                timeline. Everything stays under your domain, accounts, and control from day
                one.
              </p>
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

      {/* Industry Demonstration & Visual Showcase */}
      <section className="section-pad border-b border-[var(--color-border)] bg-[#eff5fc]/75">
        <div className="container-site space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2>Industry concept &amp; visual preview</h2>
            <Link
              href="/work"
              className="text-sm font-semibold text-[#0070f3] hover:underline"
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                {featuredProject.label} · {featuredProject.category}
              </p>
              <h3 className="text-2xl text-[#0f172a]">{featuredProject.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {featuredProject.summary}
              </p>
              <Link
                href={`/case-studies/${featuredProject.slug}`}
                className="inline-block border-b border-[#0f172a] pb-0.5 text-sm font-semibold text-[#0f172a] hover:border-[#0070f3] hover:text-[#0070f3]"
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
