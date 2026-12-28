import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";

import Magnet from "@/components/Magnet";
import SplitText from "@/components/SplitText";
import SpotlightCard from "@/components/SpotlightCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  IMPORTANT_LINK_CATEGORIES,
  IMPORTANT_LINKS_DISCLAIMER_PREFIX,
  IMPORTANT_LINKS_WHATSAPP_URL,
} from "@/data/importantLinks";
import { SHOP_DETAILS } from "@/lib/constants";

interface ImportantLinksSectionProps {
  compactTop?: boolean;
}

export function ImportantLinksSection({ compactTop = false }: ImportantLinksSectionProps) {
  const prefersReduced = useReducedMotion();
  const [filterQuery, setFilterQuery] = useState("");

  const normalizedQuery = filterQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return IMPORTANT_LINK_CATEGORIES;
    return IMPORTANT_LINK_CATEGORIES.map((category) => {
      const catMatches = category.title.toLowerCase().includes(normalizedQuery);
      const matchingLinks = catMatches
        ? category.links
        : category.links.filter(
            (link) =>
              link.label.toLowerCase().includes(normalizedQuery) ||
              link.domain.toLowerCase().includes(normalizedQuery)
          );
      return {
        ...category,
        links: matchingLinks,
      };
    }).filter((category) => category.links.length > 0);
  }, [normalizedQuery]);

  const totalLinksShown = filteredCategories.reduce((sum, cat) => sum + cat.links.length, 0);

  return (
    <section
      id="important-links"
      className={
        compactTop
          ? "border-b border-[var(--border)] bg-[var(--background)] pt-10 pb-16 sm:pt-14 sm:pb-22"
          : "border-b border-[var(--border)] bg-[var(--background)] py-16 sm:py-22"
      }
    >
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        {/* Top Header + Quick Portal Search */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              <ExternalLink className="h-3.5 w-3.5" />
              Direct Official Portals · 17 Verified Links
            </span>

            <SplitText
              tag="h2"
              text="Services & Important Links"
              effect="rise"
              splitType="words"
              duration={0.6}
              className="mt-4 font-display text-[clamp(30px,4vw,46px)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--foreground)]"
            />

            <p className="mt-2.5 max-w-2xl text-[15.5px] leading-[1.7] text-[var(--muted-foreground)]">
              Quick one-click access to MP Online, state certificates, competitive exams, DAVV, and
              everyday central government portals.
            </p>
          </div>

          <div className="w-full max-w-sm">
            <label htmlFor="important-links-filter" className="sr-only">
              Filter official portal links
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
              <input
                id="important-links-filter"
                type="search"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter links (MPOnline, DAVV, Aadhaar, IRCTC...)"
                className="h-11 w-full rounded-full border border-[var(--border)] bg-[var(--card)] pr-10 pl-11 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-colors focus:border-[var(--accent)] focus:outline-none"
              />
              {filterQuery ? (
                <button
                  type="button"
                  onClick={() => setFilterQuery("")}
                  aria-label="Clear link filter"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {/* Official Disclaimer Banner */}
        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-[var(--accent)]/35 bg-[var(--card)] px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <p className="text-sm leading-relaxed text-[var(--foreground)]">
              {IMPORTANT_LINKS_DISCLAIMER_PREFIX}{" "}
              <a
                href={SHOP_DETAILS.phoneHref}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-2.5 py-0.5 font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--accent-ink)]" />
                <span>{SHOP_DETAILS.phoneDisplay}</span>
              </a>
              .
            </p>
          </div>

          <span className="shrink-0 self-start rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--muted-foreground)] sm:self-center">
            {totalLinksShown} {totalLinksShown === 1 ? "portal" : "portals"}
          </span>
        </div>

        {/* React Bits Spotlight Category Cards */}
        {filteredCategories.length === 0 ? (
          <div className="mt-10 rounded-[26px] border border-dashed border-[var(--border)] bg-[var(--card)] p-10 text-center">
            <p className="font-display text-lg font-bold text-[var(--foreground)]">
              No portal matched &ldquo;{filterQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setFilterQuery("")}
              className="mt-3 rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-4 py-1.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Show all 17 portals
            </button>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {filteredCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex"
              >
                <SpotlightCard
                  theme="auto"
                  spotlightColor={category.accentColor}
                  intensity={0.22}
                  spotlightSize={290}
                  borderGlow={0.9}
                  grain={0.14}
                  className="group flex w-full flex-col justify-between rounded-[28px] !p-6 transition-transform duration-300 hover:-translate-y-1 sm:!p-7"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] transition-transform duration-300 group-hover:scale-105"
                        style={{ color: category.accentColor }}
                      >
                        <ServiceIcon name={category.icon} className="h-5 w-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                          {category.links.length}{" "}
                          {category.links.length === 1 ? "Link" : "Links"}
                        </span>
                        <span className="font-mono text-xs font-bold text-[var(--muted-foreground)]">
                          {category.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[var(--foreground)]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
                      {category.subtitle}
                    </p>

                    {/* Official External Links List */}
                    <ul className="mt-5 space-y-2.5">
                      {category.links.map((link) => (
                        <li key={link.url}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-1)]/85 px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:border-[var(--accent)]/60 hover:bg-[var(--card)] hover:shadow-sm"
                          >
                            <div className="min-w-0">
                              <span className="block text-[13.5px] font-semibold leading-snug text-[var(--foreground)] transition-colors group-hover/link:text-[var(--accent-ink)]">
                                {link.label}
                              </span>
                              <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                                <span
                                  aria-hidden="true"
                                  className="inline-block h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: category.accentColor }}
                                />
                                {link.domain}
                              </span>
                            </div>

                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-all duration-200 group-hover/link:border-[var(--accent)] group-hover/link:bg-[var(--accent)] group-hover/link:text-[var(--accent-foreground)]">
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 border-t border-[var(--border)] pt-3.5 font-mono text-[11px] text-[var(--muted-foreground)]">
                    Opens official portal in a new tab
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom WhatsApp Apply CTA Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[26px] border border-[var(--border)] bg-[var(--card)] px-6 py-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
              {SHOP_DETAILS.hindiName} · {SHOP_DETAILS.shortLocation}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-[var(--foreground)] sm:text-xl">
              Want us to fill &amp; verify your form error-free?
            </h3>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              {SHOP_DETAILS.disclaimer}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Magnet padding={24} magnetStrength={3}>
              <a
                href={IMPORTANT_LINKS_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(22,163,74,0.75)] transition-all hover:bg-[#15803D] active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Apply Through Us (WhatsApp)</span>
              </a>
            </Magnet>

            <a
              href={SHOP_DETAILS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent-ink)]" />
              <span>{SHOP_DETAILS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
