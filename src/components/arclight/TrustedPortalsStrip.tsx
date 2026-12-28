const PORTAL_MARKS = [
  { name: "MPOnline", tag: "STATE" },
  { name: "MPESB", tag: "GOV.MP" },
  { name: "SSC·OTR", tag: "CENTRAL" },
  { name: "UPSC", tag: "INDIA" },
  { name: "NTA·Exams", tag: "JEE/NEET" },
  { name: "e-Pravesh", tag: "HIGHER ED" },
];

export function TrustedPortalsStrip() {
  return (
    <section
      aria-label="Verified Conducting Bodies"
      className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14"
    >
      <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
        Direct assistance across official national &amp; state portals
      </p>
      <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {PORTAL_MARKS.map((mark) => (
          <div
            key={mark.name}
            className="flex items-center gap-2 opacity-65 transition-opacity hover:opacity-100"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]/80" aria-hidden="true" />
            <span className="text-[17px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
              {mark.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
