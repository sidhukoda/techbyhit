import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-muted)]">
        <li>
          <Link
            href="/"
            className="transition-colors hover:text-[var(--color-ink)]"
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="flex items-center gap-2">
            <ChevronRight className="h-3.5 w-3.5 text-[var(--color-border-strong)]" aria-hidden="true" />
            {item.href && idx < items.length - 1 ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-[var(--color-ink)]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-[var(--color-ink)] font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
