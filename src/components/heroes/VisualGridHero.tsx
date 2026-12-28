import { ArrowDown, MapPin, Phone, Search, Star } from "lucide-react";
import { motion } from "motion/react";

import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { LOCAL_SERVICE_CATEGORIES } from "@/data/services";
import { SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface VisualGridHeroProps {
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (slug: string) => void;
  onSearchChange: (value: string) => void;
}

const ICONS = [
  "landmark",
  "briefcase",
  "graduation-cap",
  "school",
  "award",
  "library",
  "id-card",
];

export function VisualGridHero({
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
}: VisualGridHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--background)] py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--accent)" }}
      />
      <div className="relative mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">
              <Star className="h-3.5 w-3.5 fill-current text-[var(--accent-ink)]" />
              {SHOP_DETAILS.ratingLabel} · {SHOP_DETAILS.shortLocation}
            </span>

            <h1 className="mt-5 font-display text-[clamp(34px,4.2vw,54px)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--foreground)]">
              {SHOP_DETAILS.englishName}{" "}
              <span className="font-serif italic text-[var(--accent-ink)]">Services.</span>
            </h1>

            <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-[var(--muted-foreground)]">
              {SHOP_DETAILS.tagline} Filter Online Form Filling, Xerox / Photocopy, Domestic Money Transfer, and government portal tracks below.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
              <a
                href={SHOP_DETAILS.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                <span>{SHOP_DETAILS.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                <span>Bhawarkua, Indrapuri Colony</span>
              </span>
            </div>

            <div className="relative mt-6 max-w-lg">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Type Form Filling, Xerox, Money Transfer, MP Online, SSC..."
                aria-label="Search digital services"
                className="h-12 w-full rounded-full border border-[var(--border)] bg-[var(--card)] pr-5 pl-11 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] shadow-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href="#important-links"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-ink)] hover:underline"
              >
                <span>Important portal links</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a
                href="#services-list"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline"
              >
                <span>Jump to service cards</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-6">
            {LOCAL_SERVICE_CATEGORIES.map((cat, idx) => {
              const active = selectedCategory === cat.slug;
              return (
                <motion.button
                  key={cat.slug}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => onSelectCategory(active ? "all" : cat.slug)}
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border p-4 text-left transition-all",
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)] shadow-md"
                      : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)]/50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl",
                      active
                        ? "bg-[var(--accent-foreground)]/15 text-[var(--accent-foreground)]"
                        : "bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                    )}
                  >
                    <ServiceIcon name={ICONS[idx % ICONS.length]} className="h-4 w-4" />
                  </span>
                  <div className="mt-4">
                    <p className="font-display text-xs font-bold leading-snug">{cat.name}</p>
                    <p
                      className={cn(
                        "mt-0.5 font-mono text-[10px]",
                        active
                          ? "text-[var(--accent-foreground)]/80"
                          : "text-[var(--muted-foreground)]"
                      )}
                    >
                      {cat.service_count} workflows
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
