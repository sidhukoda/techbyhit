"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Monitor, Smartphone, LayoutGrid } from "lucide-react";
import type { ProjectItem } from "@/types";
import styles from "./ProjectShowcaseVisual.module.css";

interface Props {
  project: ProjectItem;
  variant?: "cover" | "detail";
}

function CampusPortalCover() {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className={styles.desktopMonitor}>
        <div className={styles.browserChrome}>
          <span className={styles.chromeDots}>
            <i />
            <i />
            <i />
          </span>
          <span>vidyapath.edu.in</span>
        </div>
        <div className="relative aspect-[16/10] w-full bg-white">
          <Image
            src="/images/education-campus.webp"
            alt="Campus admissions portal preview for educational institutes and coaching academies"
            fill
            loading="eager"
            sizes="(max-width: 768px) 92vw, 480px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className={styles.mobileCompanion}>
        <div className={styles.phoneNotch}>
          <span />
        </div>
        <div className="relative aspect-[9/17] w-full bg-white">
          <Image
            src="/images/mobile-workspace.webp"
            alt="Mobile student admissions schedule and enquiry flow"
            fill
            loading="eager"
            sizes="(max-width: 768px) 28vw, 150px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function SkincareStoreCover() {
  return (
    <div className="relative flex w-full items-center justify-center">
      {/* Authentic Botanical D2C Desktop Storefront */}
      <div className="relative w-[88%] max-w-[540px] border border-[#2c221e]/25 bg-[#faf6f1] shadow-[0_18px_36px_rgba(44,34,30,0.1)]">
        <div className="flex items-center justify-between border-b border-[#e5ddd2] bg-[#faf6f1] px-3.5 py-2 text-[9px] text-[#2c221e]">
          <span className="font-bold tracking-[0.14em] uppercase">Aarna Botanicals</span>
          <div className="hidden items-center gap-3 text-[8px] text-[#6a5b52] sm:flex">
            <span>Serums</span>
            <span>Creams</span>
            <span>Routines</span>
            <span className="border border-[#2c221e] px-1.5 py-0.5 font-semibold text-[#2c221e]">
              Bag (2)
            </span>
          </div>
        </div>
        <div className="grid grid-cols-12 items-stretch">
          <div className="col-span-6 flex flex-col justify-between p-3 sm:p-4">
            <div>
              <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#9a5b3e]">
                Daily Barrier Care
              </p>
              <p className="mt-1 font-[var(--font-serif)] text-sm leading-tight text-[#2c221e] sm:text-base">
                Cold-Pressed Serums for Indian Climates.
              </p>
              <div className="mt-2.5 border-t border-[#e5ddd2] pt-2">
                <p className="text-[9px] font-semibold text-[#2c221e]">
                  Ceramide Repair Serum · 30ml
                </p>
                <p className="text-[9px] text-[#6a5b52]">₹1,150 · Free Shipping</p>
              </div>
            </div>
            <div className="mt-2 bg-[#2c221e] px-2.5 py-1.5 text-center text-[8px] font-bold uppercase tracking-wider text-white">
              Add to Bag
            </div>
          </div>
          <div className="relative col-span-6 aspect-[4/3] bg-[#efe7dc]">
            <Image
              src="/concepts/skincare-product.webp"
              alt="Aarna Botanicals amber serum dropper bottle and ceramic moisturizer jar on natural stone"
              fill
              loading="eager"
              sizes="(max-width: 768px) 45vw, 260px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Foreground Mobile Bag Preview tucked cleanly over the photo corner */}
      <div className="absolute right-[2%] bottom-[6%] sm:bottom-[-4%] z-[6] w-[26%] min-w-[96px] max-w-[144px] border-[1.5px] border-[#2c221e] bg-white p-2 shadow-[0_14px_28px_rgba(44,34,30,0.16)] transition-transform duration-300 group-hover:-translate-y-1">
        <p className="border-b border-[#e5ddd2] pb-1 text-[8px] font-bold uppercase tracking-wider text-[#9a5b3e]">
          Shopping Bag
        </p>
        <div className="mt-1.5 space-y-1 text-[8px] text-[#2c221e]">
          <div className="flex justify-between">
            <span>Repair Serum</span>
            <span>₹1,150</span>
          </div>
          <div className="flex justify-between">
            <span>Day Balm</span>
            <span>₹890</span>
          </div>
        </div>
        <div className="mt-2 border-t border-[#e5ddd2] pt-1.5">
          <div className="flex justify-between text-[8px] font-bold text-[#2c221e]">
            <span>Total</span>
            <span>₹2,040</span>
          </div>
          <div className="mt-1.5 bg-[#9a5b3e] py-1 text-center text-[8px] font-bold text-white">
            UPI Checkout
          </div>
        </div>
      </div>
    </div>
  );
}

function IndustrialPortalCover() {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="relative w-[88%] max-w-[550px] border border-[#18212f] bg-white shadow-[0_18px_36px_rgba(24,33,47,0.11)]">
        <div className="flex items-center justify-between bg-[#18212f] px-3.5 py-2 text-[9px] text-white">
          <span className="font-bold tracking-wider uppercase">Kaveri Precision</span>
          <div className="hidden items-center gap-3 text-[8px] text-[#cbd2dd] sm:flex">
            <span>Laser Cutting</span>
            <span>CNC Milling</span>
            <span>Capabilities</span>
            <span className="bg-[#c87d18] px-2 py-0.5 font-bold text-white">Request RFQ</span>
          </div>
        </div>

        <div className="relative h-[126px] w-full overflow-hidden bg-[#18212f] sm:h-[146px]">
          <Image
            src="/concepts/industrial-workshop.webp"
            alt="Kaveri Precision manufacturing workshop with CNC laser machinery and steel flanges"
            fill
            loading="eager"
            sizes="(max-width: 768px) 90vw, 520px"
            className="object-cover"
          />
          <div className="relative z-10 flex h-full w-full flex-col justify-end bg-black/45 p-3.5 text-white">
            <span className="w-fit bg-[#c87d18] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-widest">
              OEM Manufacturing Partner
            </span>
            <p className="mt-1 text-xs font-bold sm:text-sm">
              Precision Sheet-Metal &amp; CNC Assemblies
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#e1e4ea] border-t border-[#d4d8df] bg-[#f4f5f7] px-2 py-2.5 text-[8px] text-[#18212f]">
          <div className="px-2">
            <span className="block font-bold uppercase text-[#5c6575]">Fiber Laser</span>
            <span className="font-semibold">±0.05 mm Tolerance</span>
          </div>
          <div className="px-2">
            <span className="block font-bold uppercase text-[#5c6575]">Materials</span>
            <span className="font-semibold">SS304 · Mild Steel · Al</span>
          </div>
          <div className="px-2">
            <span className="block font-bold uppercase text-[#5c6575]">Lead Dispatch</span>
            <span className="font-semibold">Pan-India B2B Supply</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthcareClinicCover() {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="relative w-[88%] max-w-[540px] border border-[#194542]/25 bg-[#f9f8f5] shadow-[0_18px_36px_rgba(25,69,66,0.1)]">
        <div className="flex items-center justify-between border-b border-[#e3dfd7] bg-white px-3.5 py-2 text-[9px] text-[#194542]">
          <span className="font-bold tracking-wide">AAROGYA CLINIC</span>
          <div className="hidden items-center gap-3 text-[8px] text-[#4e5b59] sm:flex">
            <span>Doctors</span>
            <span>Departments</span>
            <span>OPD Hours</span>
            <span className="bg-[#194542] px-2 py-0.5 font-semibold text-white">
              Book Visit
            </span>
          </div>
        </div>
        <div className="grid grid-cols-12 items-stretch">
          <div className="col-span-6 flex flex-col justify-between p-3 sm:p-4">
            <div>
              <p className="text-[8px] font-bold uppercase tracking-widest text-[#8c5e3c]">
                Family Medicine &amp; Diagnostics
              </p>
              <p className="mt-1 font-semibold leading-snug text-[11px] text-[#194542] sm:text-xs">
                Compassionate Care &amp; Clear OPD Consultation Hours.
              </p>
              <p className="mt-1.5 text-[8px] text-[#52605e]">
                Mon–Sat · 9:00 AM – 8:00 PM
              </p>
            </div>
            <div className="mt-2 bg-[#194542] px-2.5 py-1.5 text-center text-[8px] font-semibold text-white">
              Book Doctor Slot
            </div>
          </div>
          <div className="relative col-span-6 aspect-[4/3] bg-[#eae5dc]">
            <Image
              src="/concepts/healthcare-interior.webp"
              alt="Aarogya Multi-Speciality Clinic reception lobby with daylight and clear patient signage"
              fill
              loading="eager"
              sizes="(max-width: 768px) 45vw, 260px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Foreground Mobile Appointment Card tucked cleanly over photo corner */}
      <div className="absolute right-[2%] bottom-[6%] sm:bottom-[-4%] z-[6] w-[28%] min-w-[104px] max-w-[154px] border border-[#194542] bg-white p-2.5 shadow-[0_14px_28px_rgba(25,69,66,0.15)] transition-transform duration-300 group-hover:-translate-y-1">
        <p className="text-[8px] font-bold uppercase tracking-wider text-[#8c5e3c]">
          Doctor Schedule
        </p>
        <p className="mt-0.5 text-[9px] font-bold text-[#194542]">Dr. Meera Kulkarni</p>
        <p className="text-[8px] text-[#5c6866]">MD · General Medicine</p>
        <div className="mt-2 grid grid-cols-2 gap-1 text-[8px] font-semibold">
          <span className="border border-[#194542] bg-[#194542] px-1 py-0.5 text-center text-white">
            10:30 AM
          </span>
          <span className="border border-[#cfd6d4] px-1 py-0.5 text-center text-[#194542]">
            11:15 AM
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailInteractive({ project }: { project: ProjectItem }) {
  const [tab, setTab] = useState<number>(0);

  if (project.slug === "education-campus-portal") {
    const tabs = ["Admissions Portal", "Course & Batch View", "Mobile Student Enquiry"];
    return (
      <div className={styles.detailWrap}>
        <div className={styles.detailBar}>
          <span className={styles.detailEyebrow}>
            {project.label} · {project.category}
          </span>
          <div className={styles.detailTabs} role="tablist" aria-label="Academy portal screens">
            {tabs.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`${styles.detailTab} ${tab === i ? styles.detailTabActive : ""}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.detailCanvas}>
          {tab === 0 && (
            <div className="mx-auto max-w-4xl overflow-hidden rounded-[14px] border border-[#cbd5e1] bg-white shadow-lg">
              <div className={styles.browserChrome}>
                <span className={styles.chromeDots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span>vidyapath.edu.in — Admissions Portal</span>
              </div>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/education-campus.webp"
                  alt="Desktop campus portal showing student collaboration and admission links"
                  fill
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
          {tab === 1 && (
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 rounded-[18px] border border-[#dce6f2] bg-white p-6 md:grid-cols-3">
              <div className="rounded-[14px] border border-[#e2ecf7] bg-[#f8fbff] p-4">
                <p className="text-xs font-bold uppercase text-[#0070f3]">Batch Directory</p>
                <p className="mt-2 text-base font-bold text-[#0f172a]">Morning &amp; Weekend</p>
                <p className="mt-1 text-xs text-[#475569]">Readable course schedules and eligibility details without PDF clutter.</p>
              </div>
              <div className="rounded-[14px] border border-[#e2ecf7] bg-[#f8fbff] p-4">
                <p className="text-xs font-bold uppercase text-[#0070f3]">Fee Overview</p>
                <p className="mt-2 text-base font-bold text-[#0f172a]">Clear Semester Split</p>
                <p className="mt-1 text-xs text-[#475569]">Transparent breakdown with counsellor callback requests.</p>
              </div>
              <div className="rounded-[14px] border border-[#e2ecf7] bg-[#f8fbff] p-4">
                <p className="text-xs font-bold uppercase text-[#0070f3]">Campus Updates</p>
                <p className="mt-2 text-base font-bold text-[#0f172a]">Entrance Alerts</p>
                <p className="mt-1 text-xs text-[#475569]">Easy announcement notices for students and parents.</p>
              </div>
            </div>
          )}
          {tab === 2 && (
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex justify-center md:col-span-5">
                <div className="w-[260px] overflow-hidden rounded-[22px] border-2 border-[#0f172a] bg-white shadow-xl">
                  <div className={styles.phoneNotch}>
                    <span />
                  </div>
                  <div className="relative aspect-[9/17] w-full">
                    <Image
                      src="/images/mobile-workspace.webp"
                      alt="Mobile student admissions screen on smartphone"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-4 md:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0070f3]">
                  Mobile Student Journey
                </p>
                <h3 className="text-2xl text-[#0f172a]">
                  Built so parents and students can compare programmes easily on phones.
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Every course list, admission date, and quick callback button stays easy to read
                  on everyday Android and iOS screens without pinch-zooming.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (project.slug === "indian-d2c-storefront-blueprint") {
    const tabs = ["Storefront Homepage", "Product Collection", "Mobile Bag & Checkout"];
    return (
      <div className={styles.detailWrap}>
        <div className={styles.detailBar}>
          <span className={styles.detailEyebrow}>Aarna Botanicals · Wellness Commerce Concept</span>
          <div className={styles.detailTabs} role="tablist" aria-label="Skincare store screens">
            {tabs.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`${styles.detailTab} ${tab === i ? styles.detailTabActive : ""}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.detailCanvas}>
          {tab === 0 && (
            <div className="mx-auto max-w-4xl border border-[#2c221e]/25 bg-[#faf6f1] shadow-md">
              <div className="flex items-center justify-between border-b border-[#e5ddd2] px-5 py-3 text-xs text-[#2c221e]">
                <span className="font-bold tracking-[0.16em] uppercase">Aarna Botanicals</span>
                <div className="hidden gap-5 text-[#6a5b52] sm:flex">
                  <span>Face Serums</span>
                  <span>Moisturisers</span>
                  <span>Skin Concerns</span>
                  <span className="font-semibold text-[#2c221e]">Bag (2)</span>
                </div>
              </div>
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="relative aspect-[4/3] w-full md:col-span-6">
                  <Image
                    src="/concepts/skincare-product.webp"
                    alt="Amber dropper bottle and stone cream jar from the Aarna Botanicals storefront concept"
                    fill
                    sizes="(max-width: 1024px) 95vw, 450px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4 p-6 md:col-span-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#9a5b3e]">
                    Small-Batch Formulations
                  </p>
                  <h3 className="font-[var(--font-serif)] text-3xl text-[#2c221e]">
                    Gentle botanical skincare designed for humid Indian weather.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6a5b52]">
                    Clean ingredient breakdown, fragrance-free formulas, and clear volume sizing in
                    30ml and 50g packs with free delivery above ₹999.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <span className="bg-[#2c221e] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                      Shop Bestsellers
                    </span>
                    <span className="border border-[#2c221e] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2c221e]">
                      Explore Routines
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 1 && (
            <div className="mx-auto max-w-4xl border border-[#2c221e]/20 bg-[#faf6f1] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5ddd2] pb-4">
                <h3 className="font-[var(--font-serif)] text-2xl text-[#2c221e]">
                  Core Hydration &amp; Barrier Collection
                </h3>
                <div className="flex gap-4 text-xs font-semibold text-[#6a5b52]">
                  <span className="border-b-2 border-[#9a5b3e] pb-1 text-[#2c221e]">All Care</span>
                  <span>Oily &amp; Humid Skin</span>
                  <span>Dry Barrier</span>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    name: "Ceramide Repair Serum",
                    meta: "30ml · Niacinamide 5% + Cica",
                    price: "₹1,150",
                  },
                  {
                    name: "Sandalwood Moisture Balm",
                    meta: "50g · Barrier Comfort Cream",
                    price: "₹890",
                  },
                  {
                    name: "Vetiver Gentle Cleanser",
                    meta: "100ml · pH 5.5 Gel Wash",
                    price: "₹640",
                  },
                ].map((sku) => (
                  <div key={sku.name} className="border border-[#e5ddd2] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9a5b3e]">
                      In Stock
                    </p>
                    <p className="mt-1 font-semibold text-[#2c221e]">{sku.name}</p>
                    <p className="mt-1 text-xs text-[#6a5b52]">{sku.meta}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#efe7dc] pt-3">
                      <span className="font-bold text-[#2c221e]">{sku.price}</span>
                      <span className="bg-[#2c221e] px-2.5 py-1 text-[11px] font-semibold text-white">
                        Add to Bag
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex justify-center md:col-span-5">
                <div className="w-[270px] border-2 border-[#2c221e] bg-[#faf6f1] p-4 shadow-lg">
                  <p className="border-b border-[#e5ddd2] pb-2 text-xs font-bold uppercase tracking-widest text-[#9a5b3e]">
                    Mobile Checkout · 2 Items
                  </p>
                  <div className="mt-3 space-y-2.5 text-xs text-[#2c221e]">
                    <div className="flex justify-between border-b border-[#efe7dc] pb-2">
                      <div>
                        <p className="font-semibold">Ceramide Repair Serum</p>
                        <p className="text-[11px] text-[#6a5b52]">Qty 1 · 30ml</p>
                      </div>
                      <span className="font-semibold">₹1,150</span>
                    </div>
                    <div className="flex justify-between border-b border-[#efe7dc] pb-2">
                      <div>
                        <p className="font-semibold">Sandalwood Moisture Balm</p>
                        <p className="text-[11px] text-[#6a5b52]">Qty 1 · 50g</p>
                      </div>
                      <span className="font-semibold">₹890</span>
                    </div>
                    <div className="flex justify-between pt-1 font-bold">
                      <span>Order Total (Free Shipping)</span>
                      <span>₹2,040</span>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="bg-[#2c221e] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white">
                      Pay via UPI / Cards
                    </div>
                    <div className="border border-[#2c221e] py-2 text-center text-xs font-semibold text-[#2c221e]">
                      Cash on Delivery Available
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3 md:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#9a5b3e]">
                  Mobile Conversion Focus
                </p>
                <h3 className="text-2xl text-[#2c221e]">
                  Transparent checkout clarity tailored to Indian shoppers.
                </h3>
                <p className="text-sm leading-relaxed text-[#5c514a]">
                  Shoppers confirm item sizes, free shipping thresholds, UPI options, and cash-on-delivery
                  availability inside one focused mobile drawer without hidden step surprises.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (project.slug === "b2b-msme-lead-portal") {
    const tabs = ["Corporate Homepage", "Product Catalogue", "Mobile RFQ Experience"];
    return (
      <div className={styles.detailWrap}>
        <div className={styles.detailBar}>
          <span className={styles.detailEyebrow}>Kaveri Precision Works · Industrial B2B Concept</span>
          <div className={styles.detailTabs} role="tablist" aria-label="Industrial portal screens">
            {tabs.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`${styles.detailTab} ${tab === i ? styles.detailTabActive : ""}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.detailCanvas}>
          {tab === 0 && (
            <div className="mx-auto max-w-4xl border border-[#18212f] bg-white shadow-md">
              <div className="flex items-center justify-between bg-[#18212f] px-5 py-3 text-xs text-white">
                <span className="font-bold tracking-wider uppercase">Kaveri Precision Works</span>
                <div className="hidden gap-5 text-[#cbd2dd] sm:flex">
                  <span>CNC Machining</span>
                  <span>Laser Cutting</span>
                  <span>Quality Assurance</span>
                  <span className="bg-[#c87d18] px-2.5 py-0.5 font-bold text-white">Request RFQ</span>
                </div>
              </div>
              <div className="relative h-[230px] w-full sm:h-[290px]">
                <Image
                  src="/concepts/industrial-workshop.webp"
                  alt="Kaveri Precision automated CNC and fiber laser floor with stainless steel components"
                  fill
                  sizes="(max-width: 1024px) 95vw, 880px"
                  className="object-cover"
                />
                <div className="relative z-10 flex h-full w-full flex-col justify-end bg-black/45 p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#f6ad55]">
                    Chakan MIDC · Precision Component Supplier
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                    Reliable Laser Fabrication &amp; CNC Turned Parts for OEM Teams.
                  </h3>
                </div>
              </div>
            </div>
          )}

          {tab === 1 && (
            <div className="mx-auto max-w-4xl border border-[#d4d8df] bg-white p-6">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="relative aspect-[4/3] w-full border border-[#d4d8df] md:col-span-5">
                  <Image
                    src="/images/cnc-milling.webp"
                    alt="Precision 5-axis CNC aluminum milling operation with industrial coolant"
                    fill
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-cover"
                  />
                </div>
                <div className="md:col-span-7">
                  <h3 className="text-xl font-bold text-[#18212f]">
                    Machinery &amp; Tolerance Specification Catalogue
                  </h3>
                  <p className="mt-1 text-sm text-[#5c6575]">
                    Published directly in readable HTML tables so industrial buyers and search
                    engines can inspect capacities immediately.
                  </p>
                </div>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b-2 border-[#18212f] bg-[#f4f5f7] text-[#18212f]">
                      <th className="p-3">Capability</th>
                      <th className="p-3">Max Capacity</th>
                      <th className="p-3">Precision</th>
                      <th className="p-3">Materials Supported</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e1e4ea] text-[#353d4b]">
                    <tr>
                      <td className="p-3 font-semibold">Fiber Laser Cutting</td>
                      <td className="p-3">3000 × 1500 mm</td>
                      <td className="p-3">±0.05 mm</td>
                      <td className="p-3">Mild Steel, SS304/316, Aluminium</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">5-Axis CNC Milling</td>
                      <td className="p-3">1200 × 650 × 550 mm</td>
                      <td className="p-3">±0.015 mm</td>
                      <td className="p-3">EN19, EN24, Brass, Aluminium 6061</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">CNC Hydraulic Bending</td>
                      <td className="p-3">Up to 12 mm plate</td>
                      <td className="p-3">±0.25° angle</td>
                      <td className="p-3">Sheet Enclosures &amp; Brackets</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="flex justify-center md:col-span-5">
                <div className="w-[270px] border-2 border-[#18212f] bg-white p-4 shadow-lg">
                  <p className="border-b border-[#e1e4ea] pb-2 text-xs font-bold uppercase tracking-wider text-[#18212f]">
                    Quick Procurement RFQ
                  </p>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="border border-[#d4d8df] bg-[#f4f5f7] p-2">
                      <span className="block text-[10px] text-[#5c6575]">Selected Process</span>
                      <span className="font-semibold text-[#18212f]">Laser Cut Enclosures (SS304)</span>
                    </div>
                    <div className="border border-[#d4d8df] bg-[#f4f5f7] p-2">
                      <span className="block text-[10px] text-[#5c6575]">Batch Quantity</span>
                      <span className="font-semibold text-[#18212f]">250 Units · Repeat Monthly</span>
                    </div>
                    <div className="bg-[#18212f] py-2.5 text-center font-bold text-white">
                      Send RFQ Enquiry
                    </div>
                    <div className="border border-[#18212f] py-2 text-center font-semibold text-[#18212f]">
                      Share Drawing on WhatsApp
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3 md:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#c87d18]">
                  Direct Procurement Flow
                </p>
                <h3 className="text-2xl text-[#18212f]">
                  Capture qualified manufacturing requests instead of losing visitors to dead PDFs.
                </h3>
                <p className="text-sm leading-relaxed text-[#5c6575]">
                  Procurement managers can verify material tolerances on their phone and immediately
                  submit component requirements via structured enquiry or WhatsApp.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Project 4: Healthcare Clinic & Local SEO
  const tabs = ["Clinic Homepage", "Doctor Profiles", "Mobile Booking & Local Visibility"];
  return (
    <div className={styles.detailWrap}>
      <div className={styles.detailBar}>
        <span className={styles.detailEyebrow}>Aarogya Multi-Speciality Clinic · Healthcare Concept</span>
        <div className={styles.detailTabs} role="tablist" aria-label="Healthcare portal screens">
          {tabs.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`${styles.detailTab} ${tab === i ? styles.detailTabActive : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.detailCanvas}>
        {tab === 0 && (
          <div className="mx-auto max-w-4xl border border-[#194542]/25 bg-[#f9f8f5] shadow-md">
            <div className="flex items-center justify-between border-b border-[#e3dfd7] bg-white px-5 py-3 text-xs text-[#194542]">
              <span className="font-bold tracking-wide">AAROGYA CLINIC</span>
              <div className="hidden gap-5 text-[#4e5b59] sm:flex">
                <span>Specialists</span>
                <span>OPD Schedule</span>
                <span>Diagnostics</span>
                <span className="bg-[#194542] px-3 py-1 font-semibold text-white">
                  Book Appointment
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 items-center md:grid-cols-12">
              <div className="relative aspect-[4/3] w-full md:col-span-6">
                <Image
                  src="/concepts/healthcare-interior.webp"
                  alt="Aarogya Multi-Speciality Clinic reception lobby designed for calm patient welcome"
                  fill
                  sizes="(max-width: 1024px) 95vw, 450px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4 p-6 md:col-span-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#8c5e3c]">
                  Primary &amp; Speciality Healthcare
                </p>
                <h3 className="text-2xl font-bold text-[#194542]">
                  Calm, accessible patient care with transparent OPD consultation schedules.
                </h3>
                <p className="text-sm leading-relaxed text-[#4e5b59]">
                  Designed for effortless reading across generations with clear department directions,
                  phone reception support, and same-day appointment slots.
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === 1 && (
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                name: "Dr. Meera Kulkarni",
                cred: "MD · General Medicine",
                hours: "Mon–Sat · 9:30 AM – 1:30 PM",
              },
              {
                name: "Dr. Arjun Deshmukh",
                cred: "MS · Orthopaedics",
                hours: "Mon–Fri · 4:30 PM – 8:00 PM",
              },
              {
                name: "Dr. Kavita Rao",
                cred: "MD · Paediatrics",
                hours: "Tue–Sun · 10:00 AM – 2:00 PM",
              },
            ].map((doc) => (
              <div key={doc.name} className="border border-[#194542]/20 bg-white p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8c5e3c]">
                  Consultant Profile
                </p>
                <p className="mt-1 text-lg font-bold text-[#194542]">{doc.name}</p>
                <p className="text-xs font-medium text-[#4e5b59]">{doc.cred}</p>
                <p className="mt-4 border-t border-[#e3dfd7] pt-3 text-xs text-[#24302f]">
                  {doc.hours}
                </p>
                <div className="mt-3 bg-[#194542] py-2 text-center text-xs font-semibold text-white">
                  Request Time Slot
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 2 && (
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex justify-center md:col-span-5">
              <div className="w-[270px] border-2 border-[#194542] bg-[#f9f8f5] p-4 shadow-lg">
                <p className="border-b border-[#e3dfd7] pb-2 text-xs font-bold uppercase tracking-wider text-[#8c5e3c]">
                  Patient Appointment Request
                </p>
                <div className="mt-3 space-y-2 text-xs text-[#194542]">
                  <p className="font-bold">Dr. Meera Kulkarni · OPD</p>
                  <p className="text-[11px] text-[#4e5b59]">Select Morning Consultation Slot</p>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-semibold">
                    <span className="bg-[#194542] py-1.5 text-center text-white">10:30 AM</span>
                    <span className="border border-[#cfd6d4] bg-white py-1.5 text-center">
                      11:15 AM
                    </span>
                  </div>
                  <div className="mt-3 border-t border-[#e3dfd7] pt-2 text-[11px] text-[#4e5b59]">
                    Clinic Address &amp; Hours verified consistently across local listings (no fake
                    rankings or fabricated scores).
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-3 md:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#8c5e3c]">
                Local Patient Discovery
              </p>
              <h3 className="text-2xl text-[#194542]">
                Help neighbourhood families find accurate hours, doctors, and direct phone support.
              </h3>
              <p className="text-sm leading-relaxed text-[#4e5b59]">
                Clean clinic structured data, legible mobile fonts, and one-tap appointment booking
                make visiting the clinic simple on any device.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectShowcaseVisual({ project, variant = "cover" }: Props) {
  if (variant === "detail") {
    return <ProjectDetailInteractive project={project} />;
  }

  return (
    <div className={styles.coverRoot}>
      <div className={styles.coverInteractive}>
        {project.slug === "education-campus-portal" && <CampusPortalCover />}
        {project.slug === "indian-d2c-storefront-blueprint" && <SkincareStoreCover />}
        {project.slug === "b2b-msme-lead-portal" && <IndustrialPortalCover />}
        {project.slug === "local-healthcare-clinic-web" && <HealthcareClinicCover />}
      </div>
      <span className={styles.typeCaption}>{project.label}</span>
      <span className={styles.hoverCta} aria-hidden="true">
        <span>View Project</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </div>
  );
}

export const ShowcaseDeviceIcons = { Monitor, Smartphone, LayoutGrid };
