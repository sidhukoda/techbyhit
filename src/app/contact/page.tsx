import type { Metadata } from "next";
import { Phone, Mail, MessageSquare } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact TechbyHIT | Tell Us What You're Working On",
  description:
    "Share your business goals, website or software requirements, or marketing questions with TechbyHIT. Call +91 77196 06181, message on WhatsApp, or use the project planner.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; budget?: string; scope?: string }>;
}) {
  const { service, budget, scope } = await searchParams;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <h1 className="max-w-4xl">Tell us what you&apos;re working on.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Share your business goals, project requirements, or questions. Use our
            short project planner below or contact us directly by phone, WhatsApp, or
            email.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="bg-[var(--color-surface)] p-7 md:p-10">
              <h2 className="mb-6 text-2xl">Project planner</h2>
              <ContactForm
                defaultService={service}
                defaultBudget={budget}
                defaultScope={scope}
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border-t border-[var(--color-border-strong)] pt-6">
              <h2 className="text-xl">Direct contact</h2>
              <div className="mt-6 space-y-5">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-4 border-b border-[var(--color-border)] pb-4 transition-colors hover:text-[var(--color-accent)]"
                >
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[var(--color-muted)]">Telephone</p>
                    <p className="mt-1 text-base font-medium">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 border-b border-[var(--color-border)] pb-4 transition-colors hover:text-[var(--color-accent)]"
                >
                  <MessageSquare
                    className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[var(--color-muted)]">WhatsApp</p>
                    <p className="mt-1 text-base font-medium">
                      Message TechbyHIT on WhatsApp
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-start gap-4 transition-colors hover:text-[var(--color-accent)]"
                >
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[var(--color-muted)]">Email</p>
                    <p className="mt-1 text-base font-medium">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="border-t border-[var(--color-border-strong)] pt-6">
              <h2 className="text-xl">Working hours (IST)</h2>
              <dl className="mt-4 divide-y divide-[var(--color-border)] text-sm">
                {siteConfig.contact.workingHours.map((row) => (
                  <div key={row.day} className="flex justify-between py-2.5">
                    <dt className="text-[var(--color-muted)]">{row.day}</dt>
                    <dd className="font-medium text-[var(--color-ink)]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-[var(--color-muted)]">
                Service availability: {siteConfig.contact.serviceArea}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
