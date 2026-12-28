import { ArrowUpRight, Info, Search, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

import RubberSegment from "@/components/RubberSegment";
import SpotlightCard from "@/components/SpotlightCard";
import { DataOriginNotice } from "@/components/ui/DataOriginNotice";
import { cn } from "@/lib/utils";
import type { DataOrigin, ExamCategoryItem, ExamItem } from "@/types";

interface ExamsDirectorySectionProps {
  exams: ExamItem[];
  categories: ExamCategoryItem[];
  source: DataOrigin;
}

const LEVEL_SEGMENTS = [
  { value: "all", label: "All Levels" },
  { value: "National", label: "National" },
  { value: "State", label: "State (MP)" },
];

export function ExamsDirectorySection({
  exams,
  categories,
  source,
}: ExamsDirectorySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExams = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return exams.filter((exam) => {
      const matchesCat =
        selectedCategory === "all" || exam.category_slug === selectedCategory;
      const matchesLevel =
        selectedLevel === "all" || exam.level === selectedLevel;
      const matchesQuery =
        !query ||
        exam.name.toLowerCase().includes(query) ||
        exam.short_name.toLowerCase().includes(query) ||
        exam.conducting_body.toLowerCase().includes(query) ||
        exam.description.toLowerCase().includes(query);
      return matchesCat && matchesLevel && matchesQuery;
    });
  }, [exams, selectedCategory, selectedLevel, searchQuery]);

  return (
    <section className="bg-[#F9FCFB] py-14 sm:py-20">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0F4953]/60"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search JEE, NEET, UPSC, SSC, CUET, IBPS..."
              aria-label="Search examinations"
              className="h-12 w-full rounded-full border border-[#0F4953]/16 bg-[#CBF5EF]/25 pr-10 pl-11 text-sm text-[#0F4953] placeholder:text-[#0F4953]/50 focus:border-[#0F4953] focus:bg-[#F9FCFB] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear examination search"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-[#0F4953] hover:text-[#F98E6E]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <RubberSegment
              items={LEVEL_SEGMENTS}
              value={selectedLevel}
              onChange={(val) => setSelectedLevel(val)}
              trackColor="#0F4953"
              thumbColor="#F98E6E"
              textColor="#CBF5EF"
              activeTextColor="#0F4953"
              size="sm"
              radius={999}
              equalSlots={false}
              aria-label="Filter examinations by level"
            />
            <DataOriginNotice source={source} label="Examination streams" />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter examinations by category">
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
            All Streams ({exams.length})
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
              {cat.name} ({cat.exam_count})
            </button>
          ))}
        </div>

        {filteredExams.length > 0 ? (
          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredExams.map((exam) => (
              <SpotlightCard
                key={exam.id}
                theme="light"
                spotlightColor="#CBF5EF"
                intensity={0.45}
                borderGlow={0.65}
                className="group rounded-[26px] border border-[#0F4953]/12 !bg-[#F9FCFB] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0F4953]/30"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FFCFD2]/65 px-3 py-1 font-mono text-[11px] font-semibold text-[#0F4953]">
                        {exam.category}
                      </span>
                      <span className="rounded-full bg-[#0F4953] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#CBF5EF]">
                        {exam.level} Level
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-[22px] font-bold leading-[1.3] tracking-[-0.02em] text-[#0F4953] transition-colors group-hover:text-[#F98E6E]">
                      {exam.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-[#0F4953]/70">
                      Conducting Authority: {exam.conducting_body}
                    </p>
                    <p className="mt-3 text-sm leading-[1.7] text-[#0F4953]/80">{exam.description}</p>

                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#CBF5EF]/45 p-3.5 text-xs leading-relaxed text-[#0F4953]/85">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4953]" aria-hidden="true" />
                      <span>{exam.schedule_note}</span>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#0F4953]/10 pt-4">
                    <a
                      href={exam.official_portal_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-between text-sm font-semibold text-[#0F4953] transition-colors group-hover:text-[#F98E6E]"
                    >
                      <span>Official {exam.short_name} Portal</span>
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
              No matching examinations found
            </p>
            <p className="mt-1 text-sm text-[#0F4953]/75">
              Try searching another examination or switching categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSelectedLevel("all");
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
