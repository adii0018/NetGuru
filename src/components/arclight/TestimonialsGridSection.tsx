import { Reveal } from "@/components/arclight/Reveal";

const FEATURED_STORY = {
  quote:
    "“From JEE Main registration and MP e-Pravesh college choice locking to MPTAAS scholarship verification, every scan and receipt was checked calmly in one place — zero rejections across all three rounds.”",
  name: "Ananya Deshmukh",
  role: "B.Tech Applicant, Bhopal",
  image: "/images/hero/face-1.jpg",
  metrics: [
    { value: "3 portals", label: "filed cleanly in sequence" },
    { value: "0 errors", label: "photo or PDF scan rejections" },
    { value: "15 min", label: "average desk review cycle" },
  ],
};

const TESTIMONIAL_CARDS = [
  {
    quote:
      "“My SSC OTR profile and photo resizing used to fail every time on mobile browsers. At NetGuru they checked the exact 38 KB spec and printed the confirmation on the spot.”",
    name: "Rohan Patidar",
    role: "SSC CGL Aspirant · Indore",
    initials: "RP",
  },
  {
    quote:
      "“Got my MP Domicile and Income certificate updated cleanly via MP Online with Samagra alignment. Tracking the status was effortless.”",
    name: "Meera Chouhan",
    role: "Citizen Applicant · Bhopal",
    initials: "MC",
  },
  {
    quote:
      "“During NEET UG and CUET registrations, their team made sure my category PDF was crisp at 200 DPI and matched NTA guidelines.”",
    name: "Kabir Shrivastava",
    role: "Medical & CUET Candidate",
    initials: "KS",
  },
  {
    quote:
      "“MP e-Pravesh choice filling felt confusing until they organized my college preference list and gave me verified round printouts.”",
    name: "Pooja Raghuwanshi",
    role: "UG Counseling Student · Vidisha",
    initials: "PR",
  },
  {
    quote:
      "“My National Scholarship Portal renewal and NPCI Aadhaar seeding check were resolved in a single visit without running between counters.”",
    name: "Harshvardhan Joshi",
    role: "NSP & MPTAAS Scholar",
    initials: "HJ",
  },
  {
    quote:
      "“Whether it is RGPV semester exam forms, migration certificates, or MPESB applications, they only open official portals and double-check every field.”",
    name: "Sneha Malviya",
    role: "Engineering Graduate · Ujjain",
    initials: "SM",
  },
];

export function TestimonialsGridSection() {
  return (
    <section id="customers" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal className="mx-auto max-w-[660px] text-center">
        <h2 className="text-balance text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--foreground)]">
          Applicants who visit tend to stay
        </h2>
        <p className="mt-4 text-base leading-[1.6] text-[var(--muted-foreground)] sm:text-[17px]">
          Students, parents, and job aspirants rely on NetGuru across exam cycles, admissions, and
          state citizen portals.
        </p>
      </Reveal>

      {/* Featured Case Study Card */}
      <Reveal delay={0.06} className="mt-10 grid overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] lg:grid-cols-12">
        <div className="relative min-h-[280px] overflow-hidden bg-[var(--muted)] lg:col-span-4">
          <img
            src={FEATURED_STORY.image}
            alt={FEATURED_STORY.name}
            className="h-full w-full object-cover object-top grayscale contrast-110"
          />
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
              Applicant Story
            </span>
            <blockquote className="mt-5 text-[clamp(1.25rem,2.3vw,1.65rem)] font-medium leading-[1.35] tracking-[-0.025em] text-[var(--foreground)]">
              {FEATURED_STORY.quote}
            </blockquote>
            <p className="mt-4 text-sm font-medium text-[var(--foreground)]">
              {FEATURED_STORY.name}{" "}
              <span className="font-normal text-[var(--muted-foreground)]">
                · {FEATURED_STORY.role}
              </span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
            {FEATURED_STORY.metrics.map((metric) => (
              <div key={metric.value}>
                <p className="text-2xl font-medium tracking-[-0.03em] text-[var(--foreground)]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 3x2 Quote Grid */}
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIAL_CARDS.map((card, idx) => (
          <Reveal
            key={card.name}
            delay={idx * 0.05}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6"
          >
            <p className="text-sm leading-[1.65] text-[var(--foreground)]/90">{card.quote}</p>
            <div className="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--muted)] font-mono text-xs font-medium text-[var(--foreground)]">
                {card.initials}
              </span>
              <div>
                <p className="text-sm font-medium text-[var(--foreground)]">{card.name}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{card.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
