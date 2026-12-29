import { useSearchParams } from "react-router-dom";

import { ArclightHero } from "@/components/arclight/ArclightHero";
import { ContactFaqSection } from "@/components/sections/ContactFaqSection";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { usePageTitle } from "@/lib/metadata";

export function ContactPage() {
  usePageTitle(
    "Contact NetGuru",
    "Validate and submit a service enquiry to NetGuru Digital Service Centre regarding MP Online, government job forms, entrance examinations, admissions, or scholarships."
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") ?? undefined;

  return (
    <>
      <div className="-mt-12">
        <ArclightHero />
      </div>
      <ContactFaqSection initialService={initialService} />
      <FAQAccordion />
    </>
  );
}
