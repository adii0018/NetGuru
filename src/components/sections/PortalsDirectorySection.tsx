import { ArrowUpRight, Globe, Search, ShieldCheck, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

import SpotlightCard from "@/components/SpotlightCard";
import { DataOriginNotice } from "@/components/ui/DataOriginNotice";
import { cn } from "@/lib/utils";
import type { DataOrigin, PortalCategoryItem, PortalItem } from "@/types";

interface PortalsDirectorySectionProps {
  portals: PortalItem[];
  categories: PortalCategoryItem[];
  source: DataOrigin;
}

function getHostname(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return rawUrl;
  }
}

export function PortalsDirectorySection({
  portals,
  categories,
  source,
}: PortalsDirectorySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPortals = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return portals.filter((portal) => {
      const matchesCat =
        selectedCategory === "all" || portal.category_slug === selectedCategory;
      const matchesSearch =
        !query ||
        portal.name.toLowerCase().includes(query) ||
        portal.short_name.toLowerCase().includes(query) ||
        portal.authority.toLowerCase().includes(query) ||
        portal.description.toLowerCase().includes(query) ||
        portal.official_url.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });
  }, [portals, selectedCategory, searchQuery]);

  return (
    <section className="bg-[#F9FCFB] py-14 sm:py-20">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0F4953]/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search MP Online, MPESB, SSC, UPSC, RRB, IBPS..."
              aria-label="Search verified official portals"
              className="h-12 w-full rounded-full border border-[#0F4953]/16 bg-[#CBF5EF]/25 pr-10 pl-11 text-sm text-[#0F4953] placeholder:text-[#0F4953]/50 focus:border-[#0F4953] focus:bg-[#F9FCFB] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear portal search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-[#0F4953] hover:text-[#F98E6E]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <DataOriginNotice source={source} label="Official portals" />
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter portals by category">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
              selectedCategory === "all"
                ? "border-[#0F4953] bg-[#0F4953] text-[#F9FCFB]"
                : "border-[#0F4953]/15 bg-[#F9FCFB] text-[#0F4953] hover:bg-[#CBF5EF]"
            )}
          >
            All Portals ({portals.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
                selectedCategory === cat.slug
                  ? "border-[#F98E6E] bg-[#F98E6E] text-[#0F4953]"
                  : "border-[#0F4953]/15 bg-[#F9FCFB] text-[#0F4953] hover:bg-[#CBF5EF]"
              )}
            >
              {cat.name} ({cat.portal_count})
            </button>
          ))}
        </div>

        {filteredPortals.length > 0 ? (
          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPortals.map((portal) => (
              <SpotlightCard
                key={portal.id}
                theme="light"
                spotlightColor="#CBF5EF"
                intensity={0.45}
                borderGlow={0.65}
                className="group rounded-[26px] border border-[#0F4953]/12 !bg-[#F9FCFB] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0F4953]/30"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FFCFD2]/65 px-3 py-1 font-mono text-[10.5px] font-semibold text-[#0F4953]">
                        {portal.category}
                      </span>
                      {portal.is_verified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#CBF5EF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F4953]">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Official
                        </span>
                      ) : null}
                    </div>

                    <h2 className="mt-4 font-display text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-[#0F4953] transition-colors group-hover:text-[#F98E6E]">
                      {portal.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#0F4953]/70">{portal.authority}</p>

                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#CBF5EF]/60 px-3 py-1 font-mono text-[11px] text-[#0F4953]">
                      <Globe className="h-3 w-3 text-[#0F4953]" aria-hidden="true" />
                      <span>{getHostname(portal.official_url)}</span>
                    </div>

                    <p className="mt-3 text-sm leading-[1.68] text-[#0F4953]/75">
                      {portal.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#0F4953]/10 pt-4">
                    <a
                      href={portal.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-between text-sm font-semibold text-[#0F4953] transition-colors group-hover:text-[#F98E6E]"
                    >
                      <span>Open {portal.short_name}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F4953] text-[#F9FCFB] transition-colors group-hover:bg-[#F98E6E] group-hover:text-[#0F4953]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </a>
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </motion.div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#0F4953]/25 bg-[#CBF5EF]/25 p-12 text-center">
            <p className="font-display text-lg font-bold text-[#0F4953]">
              No matching official portals found
            </p>
            <p className="mt-1 text-sm text-[#0F4953]/75">
              Try another keyword such as MP Online, SSC, UPSC, or NTA.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full bg-[#0F4953] px-5 py-2 font-mono text-xs font-semibold text-[#F9FCFB] hover:bg-[#F98E6E] hover:text-[#0F4953]"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
