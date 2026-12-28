const PORTAL_LOGOS = [
  "MPOnline",
  "MPESB",
  "SSC · OTR",
  "UPSC",
  "NTA · JEE",
  "NEET · UG",
  "CUET",
  "e-Pravesh",
  "NSP · Aid",
  "MPTAAS",
];

export function AnubiClientsWall() {
  return (
    <section
      id="about-portals"
      aria-label="Verified Conducting Bodies"
      className="border-y border-black/10 bg-[#FAF9F6] py-10 text-[#111111] dark:border-white/10 dark:bg-[#111111] dark:text-[#F6F5F2] sm:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10">
        <div className="grid grid-cols-4 items-center justify-items-center gap-x-4 gap-y-8 sm:gap-y-10 lg:grid-cols-8">
          {PORTAL_LOGOS.map((name, idx) => (
            <div
              key={name}
              style={{
                animationDelay: `${-idx * 0.72}s`,
              }}
              className={`flex items-center justify-center opacity-65 transition-opacity hover:opacity-100 ${
                idx >= 8 ? "col-span-2 lg:col-span-4" : ""
              }`}
            >
              <span className="text-center font-display text-[15px] font-semibold tracking-[-0.03em] sm:text-lg">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
