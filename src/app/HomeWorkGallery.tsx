"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { ProjectShowcaseVisual } from "@/components/portfolio/ProjectShowcaseVisual";
import styles from "./home-v2.module.css";

const categories = [
  "All Work",
  "Websites",
  "Mobile Apps",
  "Branding",
  "Marketing",
  "Business Solutions",
] as const;
type Category = (typeof categories)[number];
const projectCategories: Category[][] = [
  ["Websites", "Business Solutions"],
  ["Websites"],
  ["Marketing", "Business Solutions"],
  ["Websites", "Branding"],
];

export function HomeWorkGallery() {
  const [selected, setSelected] = useState<Category>("All Work");
  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(
      ({ index }) =>
        selected === "All Work" || projectCategories[index]?.includes(selected)
    );

  return (
    <>
      <div className={styles.categoryRow} role="group" aria-label="Portfolio categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className={styles.workGrid}>
          {visible.map(({ project }) => (
            <Link
              href={"/case-studies/" + project.slug}
              className={`group ${styles.workCard}`}
              key={project.slug}
            >
              <ProjectShowcaseVisual project={project} variant="cover" />

              <div className={styles.workMeta}>
                <div className="min-w-0">
                  <div className={styles.workMetaEyebrow}>
                    <span>{project.category}</span>
                    {project.deviceSummary && (
                      <span className={styles.workDeviceNote}>{project.deviceSummary}</span>
                    )}
                  </div>
                  <h3>{project.title}</h3>
                  <p className={styles.workCardSummary}>{project.summary}</p>
                </div>
                <span className={styles.workArrowBox} aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.workEmpty}>
          <h3>Dedicated mobile application showcases in progress.</h3>
          <p>
            Explore how we design Android, iOS, and cross-platform customer apps across our
            Mobile App Development capability page.
          </p>
          <Link href="/services/mobile-app-development">Explore App Development</Link>
        </div>
      )}
    </>
  );
}
