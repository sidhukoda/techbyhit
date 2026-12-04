"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

interface ServiceMenuGroup {
  heading: string;
  items: { label: string; href: string }[];
}

const SERVICE_MENU_GROUPS: readonly ServiceMenuGroup[] = [
  {
    heading: "Web, Apps & Software",
    items: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Custom Web Applications", href: "/services/nextjs-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "E-Commerce Development", href: "/services/ecommerce-development" },
      { label: "Custom Software & SaaS", href: "/services/software-development" },
      { label: "Backend, APIs & Databases", href: "/services/backend-api-development" },
      { label: "Website Redesign & Speed", href: "/services/website-redesign" },
      { label: "Website Care & Maintenance", href: "/services/website-maintenance" },
    ],
  },
  {
    heading: "SEO, Ads & Growth",
    items: [
      { label: "Search Engine Optimization (SEO)", href: "/services/search-engine-optimization" },
      { label: "Local Business SEO", href: "/services/local-seo" },
      { label: "Technical SEO Audits", href: "/services/technical-seo" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Google Ads Management", href: "/services/google-ads" },
      { label: "Meta Ads (FB & Instagram)", href: "/services/meta-ads" },
      { label: "PPC & Performance Marketing", href: "/services/ppc-performance-marketing" },
      { label: "Social Media Management", href: "/services/social-media-marketing" },
      { label: "Content & SEO Copywriting", href: "/services/content-marketing" },
      { label: "Conversion Rate Optimization", href: "/services/conversion-rate-optimization" },
    ],
  },
  {
    heading: "Design, AI & Business Solutions",
    items: [
      { label: "Branding & Graphic Design", href: "/services/branding-design" },
      { label: "UI/UX Product Design", href: "/services/ui-ux-design" },
      { label: "Practical AI Solutions", href: "/services/ai-solutions" },
      { label: "Business Workflow Automation", href: "/services/business-automation" },
      { label: "Email & WhatsApp Automation", href: "/services/email-whatsapp-marketing" },
      { label: "Business Analytics & Tracking", href: "/services/analytics-tracking" },
      { label: "Monitoring & Intelligence", href: "/services/monitoring-intelligence" },
      { label: "Fast Cloud Hosting", href: "/services/cloud-devops" },
      { label: "Website Security & Hardening", href: "/services/website-security" },
      { label: "Event Management Solutions", href: "/contact?service=Event+Management+Solutions" },
      { label: "Educational Institutions", href: "/industries/educational-institutions" },
      { label: "Digital Consulting & Strategy", href: "/our-approach" },
    ],
  },
] as const;

const topLinksBeforeServices = [{ label: "Home", href: "/" }] as const;
const topLinksAfterServices = [
  { label: "Solutions", href: "/solutions" },
  { label: "Our Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hoverServicesOpen, setHoverServicesOpen] = useState(false);
  const [pinnedServicesOpen, setPinnedServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesMenuOpen = hoverServicesOpen || pinnedServicesOpen;
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setHoverServicesOpen(false);
        setPinnedServicesOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setHoverServicesOpen(false);
        setPinnedServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onEscape);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onEscape);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoverServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setHoverServicesOpen(false);
    }, 150);
  };

  const closeAllMenus = () => {
    setMobileOpen(false);
    setHoverServicesOpen(false);
    setPinnedServicesOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="site-header fixed inset-x-0 top-3 z-50 px-3 transition-all duration-300 sm:top-4 sm:px-5"
    >
      <div
        aria-hidden={mobileOpen || undefined}
        className={`liquid-glass-nav mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2.5 backdrop-blur-2xl transition-all duration-300 sm:px-6 ${
          scrolled
            ? "bg-white/95 shadow-[0_14px_38px_rgba(15,23,42,0.12)] border-[#c7d9ef]"
            : "bg-white/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)] border-[#dce6f2]"
        }`}
      >
        <Link
          href="/"
          aria-label="TechbyHIT Home"
          className="flex shrink-0 items-center gap-2.5"
          onClick={closeAllMenus}
        >
          <Image
            src="/brand/logo.png"
            alt=""
            width={40}
            height={40}
            unoptimized
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="font-[var(--font-heading)] text-[19px] font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-[#0070f3] to-[#00a6d6] bg-clip-text text-transparent">
              Techby
            </span>
            <span className="text-[#475569]">HIT</span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {topLinksBeforeServices.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
              className={
                "liquid-nav-link " + (active(item.href) ? "liquid-nav-link--active" : "")
              }
            >
              {item.label}
            </Link>
          ))}

          {/* Interactive Services Mega-Menu Trigger */}
          <div
            className="relative flex items-center"
            onMouseEnter={openServicesMenu}
            onMouseLeave={scheduleCloseServicesMenu}
          >
            <Link
              href="/services"
              aria-current={active("/services") ? "page" : undefined}
              onClick={closeAllMenus}
              className={
                "liquid-nav-link " + (active("/services") ? "liquid-nav-link--active" : "")
              }
            >
              Services
            </Link>
            <button
              type="button"
              aria-label="Toggle all services menu"
              aria-expanded={servicesMenuOpen}
              aria-controls="desktop-services-megamenu"
              onClick={() => {
                if (pinnedServicesOpen) {
                  setPinnedServicesOpen(false);
                  setHoverServicesOpen(false);
                } else {
                  setPinnedServicesOpen(true);
                }
              }}
              className="grid h-7 w-7 place-items-center rounded-md text-[#475569] transition-colors hover:bg-[#e0f2fe] hover:text-[#0070f3]"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesMenuOpen ? "rotate-180 text-[#0070f3]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {topLinksAfterServices.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
              className={
                "liquid-nav-link " + (active(item.href) ? "liquid-nav-link--active" : "")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="site-header-cta btn-liquid-primary hidden px-4 py-2.5 text-sm min-[380px]:inline-flex"
          >
            Start a Project
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Complete Services Mega-Menu */}
      {servicesMenuOpen && (
        <div
          id="desktop-services-megamenu"
          role="region"
          aria-label="All TechbyHIT Services"
          onMouseEnter={openServicesMenu}
          onMouseLeave={scheduleCloseServicesMenu}
          className="mx-auto mt-2.5 hidden max-w-[1180px] rounded-[22px] border border-[#dce6f2] bg-white/98 p-7 shadow-[0_24px_48px_rgba(15,23,42,0.12)] lg:block"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#e5edf7] pb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0070f3]">
                Complete Digital Solutions Directory
              </p>
              <p className="text-xs text-[#475569]">
                Explore every engineering, design, growth, and business automation capability.
              </p>
            </div>
            <Link
              href="/services"
              onClick={closeAllMenus}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0b1324] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0070f3]"
            >
              <span>View All Services Overview</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {SERVICE_MENU_GROUPS.map((group) => (
              <div key={group.heading}>
                <p className="border-b border-[#e2e8f0] pb-2 text-xs font-bold uppercase tracking-wider text-[#0f172a]">
                  {group.heading}
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-1.5">
                  {group.items.map((svc) => (
                    <li key={svc.href + svc.label}>
                      <Link
                        href={svc.href}
                        onClick={closeAllMenus}
                        className="block py-1 text-[13px] font-medium text-[#334155] transition-colors hover:text-[#0070f3]"
                      >
                        {svc.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official Full-Screen Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className="fixed inset-0 z-[100] flex flex-col bg-[#f8fbff] overscroll-contain lg:hidden"
        >
          {/* Pinned Drawer Top Brand + Close Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#dce6f2] bg-white px-5 py-4">
            <Link
              href="/"
              aria-label="TechbyHIT Home"
              onClick={closeAllMenus}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/brand/logo.png"
                alt=""
                width={38}
                height={38}
                unoptimized
                className="h-9 w-9 object-contain"
              />
              <span className="font-[var(--font-heading)] text-[19px] font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-[#0070f3] to-[#00a6d6] bg-clip-text text-transparent">
                  Techby
                </span>
                <span className="text-[#475569]">HIT</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#cbd5e1] bg-[#eff5fc] text-[#0f172a] transition-colors hover:border-[#0070f3]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Navigation Links */}
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="flex-1 overflow-y-auto px-5 py-3"
          >
            <div className="flex flex-col divide-y divide-[#dce6f2]">
              <Link
                href="/"
                aria-current={active("/") ? "page" : undefined}
                onClick={closeAllMenus}
                className={`py-4 text-[19px] font-semibold transition-colors ${
                  active("/") ? "text-[#0070f3]" : "text-[#0f172a]"
                }`}
              >
                Home
              </Link>

              <div className="py-3.5">
                <div className="flex items-center justify-between gap-3">
                  <Link
                    href="/services"
                    aria-current={active("/services") ? "page" : undefined}
                    onClick={closeAllMenus}
                    className={`py-1 text-[19px] font-semibold transition-colors ${
                      active("/services") ? "text-[#0070f3]" : "text-[#0f172a]"
                    }`}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-label="Expand all services list"
                    onClick={() => setMobileServicesOpen((s) => !s)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#0070f3] hover:text-[#0070f3]"
                  >
                    <span>{mobileServicesOpen ? "Hide services" : "All 27+ services"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {mobileServicesOpen && (
                  <div className="mt-3.5 space-y-4 rounded-2xl border border-[#dce6f2] bg-white p-4">
                    {SERVICE_MENU_GROUPS.map((group) => (
                      <div key={group.heading}>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
                          {group.heading}
                        </p>
                        <ul className="mt-2 space-y-1.5 border-l-2 border-[#cbd5e1] pl-3">
                          {group.items.map((svc) => (
                            <li key={svc.href + svc.label}>
                              <Link
                                href={svc.href}
                                onClick={closeAllMenus}
                                className="block py-0.5 text-sm font-medium text-[#334155] hover:text-[#0070f3]"
                              >
                                {svc.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {topLinksAfterServices.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  onClick={closeAllMenus}
                  className={`py-4 text-[19px] font-semibold transition-colors ${
                    active(item.href) ? "text-[#0070f3]" : "text-[#0f172a]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Official Docked Footer with Primary CTA & Direct Contact */}
          <div className="shrink-0 border-t border-[#dce6f2] bg-white px-5 py-5">
            <Link
              href="/contact"
              onClick={closeAllMenus}
              className="btn-liquid-primary w-full py-3.5 text-sm"
            >
              Start a Project
            </Link>
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
              <a href={siteConfig.contact.emailHref} className="hover:text-[#0070f3]">
                {siteConfig.contact.email}
              </a>
              <a href={siteConfig.contact.phoneHref} className="hover:text-[#0070f3]">
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
