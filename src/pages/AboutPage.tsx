import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { SHOP_DETAILS } from "@/lib/constants";
import { usePageTitle } from "@/lib/metadata";

export function AboutPage() {
  usePageTitle(
    "About NetGuru",
    "About Netguru Online Services — Bhawarkua, Indore."
  );

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[820px] flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
        {SHOP_DETAILS.hindiName} · {SHOP_DETAILS.shortLocation}
      </span>

      <h1 className="mt-6 text-balance text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
        About NetGuru — Coming Soon
      </h1>

      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--muted-foreground)]">
        Our previous About showcase has been promoted to the Home page. A dedicated About NetGuru
        experience is coming soon.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--primary)] px-6 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
        >
          <span>Back to Home</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        <a
          href={SHOP_DETAILS.phoneHref}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-6 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
        >
          <Phone className="h-4 w-4 text-[var(--accent)]" />
          <span>{SHOP_DETAILS.phoneDisplay}</span>
        </a>
      </div>
    </section>
  );
}
