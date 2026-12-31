import { ArrowRight, CheckCircle2, Clock, MapPin, Phone, Star } from "lucide-react";
import { Link } from "react-router-dom";

import { HeroBreatheAbout } from "@/components/about/HeroBreatheAbout";
import { SHOP_DETAILS } from "@/lib/constants";
import { usePageTitle } from "@/lib/metadata";

const OPERATING_PRINCIPLES = [
  {
    num: "01",
    title: "Specification-First Preparation",
    description:
      "Every passport photograph, signature scan, and category PDF is formatted to exact portal KB and DPI guidelines before a single field is submitted.",
  },
  {
    num: "02",
    title: "Verified Official Portals Only",
    description:
      "Applications are routed directly through authentic .gov.in, .nic.in, and official university domains—never unverified mirrors.",
  },
  {
    num: "03",
    title: "Careful Pre-Lock Review",
    description:
      "Applicant names, roll numbers, categories, and college preferences are double-checked with you at the desk before final submission lock.",
  },
  {
    num: "04",
    title: "Clear Counter Receipts",
    description:
      "Every completed filing, photocopy set, or domestic money transfer concludes with a clean printout or confirmation slip for your records.",
  },
];

export function AboutPage() {
  usePageTitle(
    "About NetGuru",
    "About Netguru Online Services — Calm, accurate digital form filling, xerox, and official portal support in Bhawarkua, Indore."
  );

  return (
    <div className="w-full bg-[#FAFBF8] text-[#1E2420] transition-colors duration-300 dark:bg-[#0d100e] dark:text-[#edf1ed]">
      <HeroBreatheAbout />

      {/* Grounded Editorial Story & Local Desk Details */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#4F6F5D] dark:text-[#82a892]">
              {SHOP_DETAILS.hindiName} &middot; INDORE
            </p>
            <h2 className="mt-3 font-['Noto_Serif',Georgia,serif] text-[clamp(30px,3.6vw,44px)] font-normal leading-[1.15] tracking-[-0.015em] text-[#1E2420] dark:text-[#edf1ed]">
              Built for calm, error-free public applications.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#5A625C] dark:text-[#9ba59e]">
              Serving students, job aspirants, and families around{" "}
              <strong className="font-medium text-[#1E2420] dark:text-[#edf1ed]">
                {SHOP_DETAILS.shortLocation}
              </strong>
              , NetGuru removes the stress of tight deadlines, tricky portal uploads, and confusing
              document sizing rules.
            </p>

            <div className="mt-8 rounded-[20px] border border-[#1E2420]/10 bg-white p-6 shadow-xs dark:border-[#edf1ed]/10 dark:bg-[#161b17]">
              <div className="flex items-center gap-2 text-sm font-medium text-[#1E2420] dark:text-[#edf1ed]">
                <Star className="h-4 w-4 fill-[#4F6F5D] text-[#4F6F5D] dark:fill-[#82a892] dark:text-[#82a892]" />
                <span>{SHOP_DETAILS.ratingLabel}</span>
              </div>

              <div className="mt-4 space-y-3 text-sm text-[#5A625C] dark:text-[#9ba59e]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6F5D] dark:text-[#82a892]" />
                  <span>{SHOP_DETAILS.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4F6F5D] dark:text-[#82a892]" />
                  <span>{SHOP_DETAILS.hours.compact}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#4F6F5D] dark:text-[#82a892]" />
                  <a
                    href={SHOP_DETAILS.phoneHref}
                    className="font-medium text-[#1E2420] underline decoration-[#4F6F5D]/40 underline-offset-4 hover:text-[#4F6F5D] dark:text-[#edf1ed] dark:decoration-[#82a892]/40 dark:hover:text-[#82a892]"
                  >
                    {SHOP_DETAILS.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {OPERATING_PRINCIPLES.map((item) => (
              <article
                key={item.num}
                className="rounded-[20px] border border-[#1E2420]/10 bg-white p-6 transition-colors hover:border-[#4F6F5D]/45 dark:border-[#edf1ed]/10 dark:bg-[#161b17] dark:hover:border-[#82a892]/45"
              >
                <span className="font-mono text-xs font-semibold text-[#4F6F5D] dark:text-[#82a892]">
                  {item.num}
                </span>
                <h3 className="mt-2.5 font-['Noto_Serif',Georgia,serif] text-[21px] font-normal leading-snug text-[#1E2420] dark:text-[#edf1ed]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#5A625C] dark:text-[#9ba59e]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[#1E2420]/10 bg-[#E9EDE6] p-8 sm:flex-row sm:items-center sm:p-10 dark:border-[#edf1ed]/10 dark:bg-[#151b17]">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#4F6F5D] dark:text-[#82a892]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Ready when your documents are</span>
            </div>
            <h2 className="mt-2 font-['Noto_Serif',Georgia,serif] text-2xl font-normal text-[#1E2420] sm:text-3xl dark:text-[#edf1ed]">
              Have an upcoming form, admission, or scholarship filing?
            </h2>
            <p className="mt-2 text-sm text-[#5A625C] dark:text-[#9ba59e]">
              {SHOP_DETAILS.disclaimer}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-[#1E2420] px-5 text-sm font-medium text-[#FAFBF8] transition-colors hover:bg-[#4F6F5D] dark:bg-[#edf1ed] dark:text-[#101311] dark:hover:bg-[#82a892]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-[12px] border border-[#1E2420] px-5 text-sm font-medium text-[#1E2420] transition-colors hover:bg-[#1E2420] hover:text-[#FAFBF8] dark:border-[#edf1ed]/65 dark:text-[#edf1ed] dark:hover:bg-[#edf1ed] dark:hover:text-[#101311]"
            >
              <span>Contact Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
