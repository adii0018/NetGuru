import { useSearchParams } from "react-router-dom";

import { MinimalContactHero } from "@/components/heroes/MinimalContactHero";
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
      <MinimalContactHero />
      <ContactFaqSection initialService={initialService} />
      <FAQAccordion />
    </>
  );
}
