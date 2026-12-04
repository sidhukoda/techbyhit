"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types";
import { ProjectShowcaseVisual } from "@/components/portfolio/ProjectShowcaseVisual";

const CATEGORIES = [
  "All",
  "Web Development",
  "SEO & Growth",
  "E-Commerce",
  "Brand & UI",
] as const;

export function WorkGallery({ projects }: { projects: ProjectItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-12">
      <div
        className="flex flex-wrap gap-6 border-b border-[var(--color-border)] pb-3"
        role="tablist"
        aria-label="Filter work by discipline"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`border-b-2 pb-1 text-sm transition-colors ${
                active
                  ? "border-[#0070f3] font-semibold text-[#0f172a]"
                  : "border-transparent text-[#475569] hover:text-[#0f172a]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-20">
        {filtered.map((project, index) => {
          const reverse = index % 2 === 1;
          return (
            <article
              key={project.slug}
              className="rounded-[24px] border border-[#dce6f2] bg-white/95 p-7 shadow-[0_12px_32px_rgba(15,23,42,0.045)] md:p-9"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                <div className={`lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                    <span className="text-[#0070f3]">{project.label}</span>
                    <span className="text-slate-300">/</span>
                    <span className="text-[#475569]">{project.category}</span>
                  </div>

                  <h2 className="mt-3 text-2xl md:text-4xl">
                    <Link
                      href={`/case-studies/${project.slug}`}
                      className="transition-colors hover:text-[#0070f3]"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#334155]">
                    {project.summary}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-[var(--color-border)] pt-5">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">
                        Customer Requirements
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">
                        Solution Provided
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {project.customerSolution ?? project.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <Link
                      href={`/case-studies/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0b1324] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0070f3]"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="border-b border-[#0f172a] pb-0.5 text-sm font-semibold text-[#0f172a] hover:border-[#0070f3] hover:text-[#0070f3]"
                    >
                      Start a Similar Project
                    </Link>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
                  <ProjectShowcaseVisual project={project} variant="detail" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
