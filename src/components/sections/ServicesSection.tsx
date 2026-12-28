import {
  Banknote,
  CopyCheck,
  FileCheck2,
  Info,
  Phone,
  Search,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";

import { DataOriginNotice } from "@/components/ui/DataOriginNotice";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { DataOrigin, ServiceCategoryItem, ServiceItem } from "@/types";

interface ServicesSectionProps {
  services: ServiceItem[];
  categories: ServiceCategoryItem[];
  source: DataOrigin;
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (slug: string) => void;
  onSearchChange: (value: string) => void;
}

const CORE_ICONS = [FileCheck2, CopyCheck, Banknote];

export function ServicesSection({
  services,
  categories,
  source,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
}: ServicesSectionProps) {
  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return services.filter((item) => {
      const matchesCat =
        selectedCategory === "all" ||
        item.category_slug === selectedCategory ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });
  }, [services, selectedCategory, searchQuery]);

  return (
    <section
      id="services-list"
      className="bg-[var(--background)] py-14 text-[var(--foreground)] sm:py-20"
    >
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        {/* Core Shop Services Highlight (Bhawarkua, Indore) */}
        <div className="mb-12 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                CORE SHOP SERVICES · BHAWARKUA, INDORE
              </span>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {SHOP_DETAILS.hindiName} ({SHOP_DETAILS.englishName})
              </h2>
            </div>

            <a
              href={SHOP_DETAILS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)] px-4 py-2 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Call {SHOP_DETAILS.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SHOP_DETAILS.coreServices.map((srv, idx) => {
              const Icon = CORE_ICONS[idx] ?? FileCheck2;
              return (
                <div
                  key={srv.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--muted)]/55 p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[var(--foreground)]">
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {srv.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Important Note / Disclaimer */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-4 text-xs leading-relaxed text-[var(--foreground)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
            <p>
              <strong className="font-semibold">Important Note:</strong> {SHOP_DETAILS.disclaimer}
            </p>
          </div>
        </div>

        {/* Search + Origin */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Refine workflow search..."
              aria-label="Filter digital services"
              className="h-12 w-full rounded-full border border-[var(--border)] bg-[var(--card)] pr-10 pl-11 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear service search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-[var(--muted-foreground)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <DataOriginNotice source={source} label="Services catalog" />
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter services by category">
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
              selectedCategory === "all"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)]/50"
            )}
          >
            All ({services.length})
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={cn(
                  "rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)]/50"
                )}
              >
                {cat.name} ({cat.service_count})
              </button>
            );
          })}
        </div>

        {filteredServices.length > 0 ? (
          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </motion.div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--card)] p-12 text-center">
            <p className="text-lg font-bold text-[var(--foreground)]">
              No matching services found
            </p>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Try clearing your search keyword or selecting another service category.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("all");
                onSearchChange("");
              }}
              className="mt-5 rounded-full bg-[var(--accent)] px-5 py-2 font-mono text-xs font-semibold text-[var(--accent-foreground)]"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
