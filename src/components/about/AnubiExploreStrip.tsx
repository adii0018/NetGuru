import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export function AnubiExploreStrip() {
  return (
    <section
      id="about-explore"
      className="border-y border-black/10 bg-[#FAF9F6] text-[#111111] dark:border-white/10 dark:bg-[#111111] dark:text-[#F6F5F2]"
    >
      <Link
        to="/services"
        className="group mx-auto flex max-w-[1280px] items-end justify-between gap-6 px-5 py-14 sm:px-10 sm:py-20"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#666666] dark:text-[#A4A29C]">
            SERVICE ARCHIVE
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.8vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-1">
            Explore all services
          </h2>
        </div>

        <ArrowUpRight className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-12 sm:w-12" />
      </Link>
    </section>
  );
}
