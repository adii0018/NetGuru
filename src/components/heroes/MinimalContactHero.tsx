import { ArrowDown, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";

import { SHOP_DETAILS } from "@/lib/constants";

export function MinimalContactHero() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--background)] py-16 text-[var(--foreground)] sm:py-22">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              <Star className="h-3.5 w-3.5 fill-[var(--accent)]" />
              <span>{SHOP_DETAILS.ratingLabel}</span>
            </span>

            <h1 className="mt-5 text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
              {SHOP_DETAILS.hindiName}{" "}
              <span className="block text-[clamp(22px,2.8vw,32px)] font-medium text-[var(--muted-foreground)]">
                ({SHOP_DETAILS.englishName})
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[16.5px] leading-[1.65] text-[var(--muted-foreground)]">
              {SHOP_DETAILS.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SHOP_DETAILS.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-transform hover:scale-[1.02]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {SHOP_DETAILS.phoneDisplay}</span>
              </a>

              <a
                href={SHOP_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
              >
                <MessageCircle className="h-4 w-4 text-[var(--accent)]" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
              >
                <span>Enquiry Form</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-7 lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Visit Our Shop · Bhawarkua, Indore
            </p>

            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <p className="leading-relaxed text-[var(--foreground)]">{SHOP_DETAILS.address}</p>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <a
                  href={SHOP_DETAILS.phoneHref}
                  className="font-mono font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent)]"
                >
                  {SHOP_DETAILS.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <div className="text-[var(--muted-foreground)]">
                  <p>{SHOP_DETAILS.hours.monSat}</p>
                  <p>{SHOP_DETAILS.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
