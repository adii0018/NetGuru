import { CTASection } from "@/components/sections/CTASection";
import { ImportantLinksSection } from "@/components/sections/ImportantLinksSection";
import { usePageTitle } from "@/lib/metadata";

export function ImportantLinksPage() {
  usePageTitle(
    "Services & Important Links",
    "Direct official links for MP Online, MP e-District, Samagra, MP Bhulekh, MPESB, MPPSC, DAVV Indore, ePravesh, SSC, NTA, Aadhaar, DigiLocker, PAN, Parivahan, Passport, IRCTC, and EPFO."
  );

  return (
    <>
      <ImportantLinksSection compactTop />
      <CTASection />
    </>
  );
}
