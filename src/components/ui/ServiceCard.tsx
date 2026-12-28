import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  href?: string;
  className?: string;
}

export function ServiceCard({
  service,
  index = 0,
  href,
  className,
}: ServiceCardProps) {
  const enquireHref = href ?? `/contact?service=${encodeURIComponent(service.category)}`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between gap-6 rounded-[26px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/55 sm:p-7",
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-13 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent-ink)] transition-transform duration-300 group-hover:scale-105">
            <ServiceIcon name={service.icon} className="h-6 w-6" />
          </div>

          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-3 py-1 font-mono text-xs font-semibold text-[var(--muted-foreground)]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
          {service.category}
        </p>

        <h3 className="mt-2 font-display text-[21px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--foreground)]">
          {service.name}
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--muted-foreground)]">
          {service.description}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
        <Link
          to={enquireHref}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--accent-ink)]"
        >
          <span>Request Assistance</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <Link
          to={`/services?category=${service.category_slug}`}
          className="rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
        >
          Explore
        </Link>
      </div>
    </article>
  );
}
