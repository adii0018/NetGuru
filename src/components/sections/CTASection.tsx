import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import Magnet from "@/components/Magnet";
import { SHOP_DETAILS } from "@/lib/constants";

interface CTASectionProps {
  title?: string;
  description?: string;
}

export function CTASection({
  title = "Visit Netguru Online Services in Bhawarkua, Indore",
  description = SHOP_DETAILS.tagline,
}: CTASectionProps) {
  return (
    <section id="cta" className="bg-[var(--background)] py-16 sm:py-22">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[34px] border border-[var(--border)] bg-[var(--card)] px-7 py-12 text-[var(--foreground)] shadow-[var(--shadow-card)] sm:px-14 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--accent)" }}
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                {SHOP_DETAILS.hindiName} · {SHOP_DETAILS.ratingLabel}
              </span>

              <h2 className="mt-4 font-display text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]">
                {title}
              </h2>

              <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-[var(--muted-foreground)]">
                {description}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                {SHOP_DETAILS.disclaimer}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnet padding={20} magnetStrength={3}>
                  <a
                    href={SHOP_DETAILS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {SHOP_DETAILS.phoneDisplay}</span>
                  </a>
                </Magnet>
                <a
                  href={SHOP_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--accent-ink)]" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <span>Enquiry Form</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                  <MapPin className="h-4 w-4 text-[var(--accent-ink)]" />
                  Shop Address
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                  {SHOP_DETAILS.address}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                  <Clock className="h-4 w-4 text-[var(--accent-ink)]" />
                  Opening Hours
                </p>
                <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">
                  {SHOP_DETAILS.hours.monSat}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                  {SHOP_DETAILS.hours.sunday}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
