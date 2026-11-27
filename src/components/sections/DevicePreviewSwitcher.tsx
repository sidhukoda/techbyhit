"use client";

import type { ProjectItem } from "@/types";
import { ProjectShowcaseVisual } from "@/components/portfolio/ProjectShowcaseVisual";

export function DevicePreviewSwitcher({ project }: { project: ProjectItem }) {
  return (
    <div className="mt-6">
      <ProjectShowcaseVisual project={project} variant="detail" />
    </div>
  );
}
