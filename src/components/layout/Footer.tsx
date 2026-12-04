import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer relative z-10 border-t border-[#dce6f2] bg-[#eff5fc] text-[#0f172a]">
      <div className="container-site pt-16 pb-10 md:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/logo.png"
                alt="TechbyHIT logo"
                width={40}
                height={40}
                unoptimized
                loading="eager"
                className="h-9 w-9 object-contain"
              />
              <span className="font-[var(--font-heading)] text-xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-[#0070f3] to-[#00a6d6] bg-clip-text text-transparent">
                  Techby
                </span>
                <span className="text-[#475569]">HIT</span>
              </span>
            </Link>
            <p className="mt-4 font-[var(--font-heading)] text-base font-bold text-[#0f172a]">
              Everything Digital. Designed Around People.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#475569]">
              Thoughtful digital experiences, fast software, and clear growth solutions
              crafted for modern businesses.
            </p>
            <div className="mt-6 space-y-2 text-sm text-[#1e293b]">
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-[#0070f3]"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-[#0070f3]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-[#475569]">{siteConfig.contact.serviceArea}</p>
            </div>
          </div>

          {/* Design & Development */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Design &amp; Development
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1e293b]">
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-[#0070f3]"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="hover:text-[#0070f3]"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/branding-design" className="hover:text-[#0070f3]">
                  Branding &amp; Graphic Design
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design" className="hover:text-[#0070f3]">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-development"
                  className="hover:text-[#0070f3]"
                >
                  E-Commerce Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketing & Growth */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Marketing &amp; Growth
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1e293b]">
              <li>
                <Link
                  href="/services/search-engine-optimization"
                  className="hover:text-[#0070f3]"
                >
                  SEO Services
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="hover:text-[#0070f3]">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/social-media-marketing"
                  className="hover:text-[#0070f3]"
                >
                  Social Media Management
                </Link>
              </li>
              <li>
                <Link href="/services/content-marketing" className="hover:text-[#0070f3]">
                  Content Creation
                </Link>
              </li>
              <li>
                <Link href="/our-approach" className="hover:text-[#0070f3]">
                  Digital Consulting
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Solutions */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Business Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1e293b]">
              <li>
                <Link
                  href="/services/software-development"
                  className="hover:text-[#0070f3]"
                >
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/services/ai-solutions" className="hover:text-[#0070f3]">
                  AI &amp; Business Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?service=Event+Management+Solutions"
                  className="hover:text-[#0070f3]"
                >
                  Event Management
                </Link>
              </li>
              <li>
                <Link
                  href="/industries/educational-institutions"
                  className="hover:text-[#0070f3]"
                >
                  Educational Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-maintenance"
                  className="hover:text-[#0070f3]"
                >
                  Website Care &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#475569]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1e293b]">
              <li>
                <Link href="/about" className="hover:text-[#0070f3]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#0070f3]">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0070f3]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#0070f3]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#0070f3]">
                  Pricing Guide (INR)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Connect With Us */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#d5e2f1] pt-8 text-sm">
          <span className="font-[var(--font-heading)] font-bold text-[#0f172a]">
            Connect With Us
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[#1e293b]">
            <a href={siteConfig.contact.emailHref} className="hover:text-[#0070f3]">
              Email
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a href={siteConfig.contact.phoneHref} className="hover:text-[#0070f3]">
              Phone
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0070f3]"
            >
              WhatsApp
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0070f3]"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-slate-300">
              |
            </span>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0070f3]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Large Editorial Wordmark */}
        <div className="mt-10 overflow-hidden border-t border-[#d5e2f1] pt-6">
          <p
            aria-hidden="true"
            className="select-none font-[var(--font-heading)] text-[clamp(3.25rem,13vw,10.5rem)] font-extrabold leading-none tracking-tighter text-[#0070f3]/[0.06]"
          >
            TechbyHIT
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#d5e2f1] pt-6 text-xs text-[#475569] sm:flex-row sm:items-center">
          <p>© {currentYear} TechbyHIT. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#0f172a]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-[#0f172a]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookie-policy"
              className="transition-colors hover:text-[#0f172a]"
            >
              Cookie Policy
            </Link>
            <Link href="/sitemap.xml" className="transition-colors hover:text-[#0f172a]">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
