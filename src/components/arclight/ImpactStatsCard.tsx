import { Reveal } from "@/components/arclight/Reveal";
import { NumberTicker } from "@/components/ui/number-ticker";

const STATS = [
  {
    value: 15,
    suffix: "+",
    label: "core digital services organized across 7 verified verticals",
  },
  {
    value: 20,
    suffix: "+",
    label: "authentic .gov.in & university portals verified directly",
  },
  {
    value: 100,
    suffix: "%",
    label: "photo, signature KB & 200 DPI PDF checks before submission",
  },
  {
    value: 0,
    suffix: "",
    label: "unverified mirror links or unnecessary scan retention",
  },
];

export function ImpactStatsCard({ servicesCount = 15 }: { servicesCount?: number }) {
  const stats = [
    {
      value: servicesCount,
      suffix: "+",
      label: "core digital services organized across 7 verified verticals",
    },
    ...STATS.slice(1),
  ];

  return (
    <section
      aria-label="NetGuru precision standards"
      className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 sm:py-12"
    >
      <Reveal className="grid gap-10 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
        <div className="lg:col-span-5">
          <h2 className="text-balance text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--foreground)]">
            What applicants see at NetGuru
          </h2>
          <p className="mt-4 text-sm leading-[1.65] text-[var(--muted-foreground)] sm:text-[15px]">
            Built around specification-first document verification so students and job aspirants
            never lose an opportunity to a rejected scan or wrong upload.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--muted)]/50 p-5"
            >
              <div className="text-[clamp(2rem,3.6vw,2.85rem)] font-medium tracking-[-0.04em] text-[var(--foreground)]">
                <NumberTicker value={stat.value} className="text-[var(--foreground)]" />
                <span className="text-[var(--accent)]">{stat.suffix}</span>
              </div>
              <p className="mt-1.5 text-sm leading-[1.5] text-[var(--muted-foreground)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
