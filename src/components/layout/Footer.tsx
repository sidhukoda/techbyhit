import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer relative z-10 border-t border-[#eae7f4] bg-[#f7f5fb] text-[#222329]">
      <div className="container-site pt-16 pb-10 md:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/logo.png"
                alt="TechbyHIT logo"
                width={32}
                height={32}
                loading="eager"
                className="h-8 w-8 object-contain"
              />
              <span className="font-[var(--font-heading)] text-xl font-bold tracking-tight text-[#222329]">
                TechbyHIT
              </span>
            </Link>
            <p className="mt-4 font-[var(--font-heading)] text-base font-bold text-[#222329]">
              Everything Digital. One Destination.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5c6068]">
              Creating meaningful digital experiences and business solutions for ambitious
              brands.
            </p>
            <div className="mt-6 space-y-2 text-sm text-[#363940]">
              <p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-[#6255d8]"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-[#6255d8]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-[#5c6068]">{siteConfig.contact.serviceArea}</p>
            </div>
          </div>

          {/* Design & Development */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
              Design &amp; Development
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#363940]">
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-[#6255d8]"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-app-development"
                  className="hover:text-[#6255d8]"
                >
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/branding-design" className="hover:text-[#6255d8]">
                  Branding &amp; Graphic Design
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design" className="hover:text-[#6255d8]">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-development"
                  className="hover:text-[#6255d8]"
                >
                  E-Commerce Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketing & Growth */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
              Marketing &amp; Growth
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#363940]">
              <li>
                <Link
                  href="/services/search-engine-optimization"
                  className="hover:text-[#6255d8]"
                >
                  SEO Services
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="hover:text-[#6255d8]">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/social-media-marketing"
                  className="hover:text-[#6255d8]"
                >
                  Social Media Management
                </Link>
              </li>
              <li>
                <Link href="/services/content-marketing" className="hover:text-[#6255d8]">
                  Content Creation
                </Link>
              </li>
              <li>
                <Link href="/our-approach" className="hover:text-[#6255d8]">
                  Digital Consulting
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Solutions */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
              Business Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#363940]">
              <li>
                <Link
                  href="/services/software-development"
                  className="hover:text-[#6255d8]"
                >
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="/services/ai-solutions" className="hover:text-[#6255d8]">
                  AI &amp; Business Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?service=Event+Management+Solutions"
                  className="hover:text-[#6255d8]"
                >
                  Event Management
                </Link>
              </li>
              <li>
                <Link
                  href="/industries/educational-institutions"
                  className="hover:text-[#6255d8]"
                >
                  Educational Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-maintenance"
                  className="hover:text-[#6255d8]"
                >
                  Website Care &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-wider text-[#5c6068]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#363940]">
              <li>
                <Link href="/about" className="hover:text-[#6255d8]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#6255d8]">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#6255d8]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#6255d8]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#6255d8]">
                  Pricing Guide (INR)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Connect With Us */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#dcdde1] pt-8 text-sm">
          <span className="font-[var(--font-heading)] font-bold text-[#222329]">
            Connect With Us
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[#363940]">
            <a href={siteConfig.contact.emailHref} className="hover:text-[#6255d8]">
              Email
            </a>
            <span aria-hidden="true" className="text-black/20">
              |
            </span>
            <a href={siteConfig.contact.phoneHref} className="hover:text-[#6255d8]">
              Phone
            </a>
            <span aria-hidden="true" className="text-black/20">
              |
            </span>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6255d8]"
            >
              WhatsApp
            </a>
            <span aria-hidden="true" className="text-black/20">
              |
            </span>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6255d8]"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-black/20">
              |
            </span>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6255d8]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Large Editorial Wordmark */}
        <div className="mt-10 overflow-hidden border-t border-[#dcdde1] pt-6">
          <p
            aria-hidden="true"
            className="select-none font-[var(--font-heading)] text-[clamp(3.25rem,13vw,10.5rem)] font-bold leading-none tracking-tighter text-[#222329]/[0.055]"
          >
            TechbyHIT
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#dcdde1] pt-6 text-xs text-[#5c6068] sm:flex-row sm:items-center">
          <p>© {currentYear} TechbyHIT. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#222329]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-[#222329]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookie-policy"
              className="transition-colors hover:text-[#222329]"
            >
              Cookie Policy
            </Link>
            <Link href="/sitemap.xml" className="transition-colors hover:text-[#222329]">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
