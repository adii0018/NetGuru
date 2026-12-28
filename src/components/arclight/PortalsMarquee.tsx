import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Briefcase,
  Building2,
  Compass,
  FileCheck2,
  GraduationCap,
  IdCard,
  Landmark,
  Library,
  Printer,
  School,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Reveal } from "@/components/arclight/Reveal";
import { Marquee } from "@/components/ui/marquee";

const ROW_1 = [
  { label: "MP Online Portal", icon: Landmark },
  { label: "MPESB Recruitment", icon: Briefcase },
  { label: "SSC OTR & CGL", icon: ShieldCheck },
  { label: "UPSC Civil Services", icon: FileCheck2 },
  { label: "NTA JEE Main", icon: GraduationCap },
  { label: "NEET UG Medical", icon: BookOpenCheck },
  { label: "CUET UG & PG", icon: Compass },
  { label: "MPPSC State Service", icon: Landmark },
];

const ROW_2 = [
  { label: "MP e-Pravesh UG/PG", icon: School },
  { label: "DTE MP Counseling", icon: Compass },
  { label: "National Scholarship (NSP)", icon: Award },
  { label: "MP MPTAAS Portal", icon: Award },
  { label: "Railway RRB Apply", icon: Building2 },
  { label: "IBPS PO & Clerk", icon: Building2 },
  { label: "RGPV Exam Forms", icon: Library },
  { label: "Barkatullah University", icon: Library },
];

const ROW_3 = [
  { label: "Domicile & Income", icon: FileCheck2 },
  { label: "Caste Certificate", icon: ScrollText },
  { label: "Samagra e-KYC", icon: ShieldCheck },
  { label: "PAN Card Seva", icon: IdCard },
  { label: "Passport Seva", icon: IdCard },
  { label: "Migration & Degree", icon: ScrollText },
  { label: "200 DPI PDF Specs", icon: Printer },
  { label: "Samarth University", icon: Library },
];

function PortalPill({ label, icon: Icon }: { label: string; icon: typeof Landmark }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] shadow-2xs">
      <Icon className="h-4 w-4 text-[var(--accent)]" />
      <span className="whitespace-nowrap">{label}</span>
    </div>
  );
}

export function PortalsMarquee() {
  return (
    <section
      id="integrations"
      className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <Reveal className="mx-auto max-w-[660px] text-center">
        <h2 className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
          Connects straight to official portals
        </h2>
        <p className="mt-4 text-base leading-[1.6] text-[var(--muted-foreground)] sm:text-[17px]">
          Every citizen certificate, government recruitment form, entrance test, and scholarship
          workflow routed strictly through verified conducting bodies.
        </p>
      </Reveal>

      <div className="relative mt-10 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee pauseOnHover className="[--duration:34s] [--gap:0.75rem]">
          {ROW_1.map((item) => (
            <PortalPill key={item.label} label={item.label} icon={item.icon} />
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="[--duration:38s] [--gap:0.75rem]">
          {ROW_2.map((item) => (
            <PortalPill key={item.label} label={item.label} icon={item.icon} />
          ))}
        </Marquee>

        <Marquee pauseOnHover className="[--duration:36s] [--gap:0.75rem]">
          {ROW_3.map((item) => (
            <PortalPill key={item.label} label={item.label} icon={item.icon} />
          ))}
        </Marquee>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/government-forms"
          className="inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
        >
          <span>Explore all 20+ official portals</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
