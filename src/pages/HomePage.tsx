import { useEffect, useState } from "react";

import { AnubiClientsWall } from "@/components/about/AnubiClientsWall";
import { MissionVisionSection } from "@/components/about/MissionVisionSection";
import { PopcornAboutHero } from "@/components/about/PopcornAboutHero";
import { FaqSection } from "@/components/arclight/FaqSection";
import { ImpactStatsCard } from "@/components/arclight/ImpactStatsCard";
import { TestimonialDeckPro } from "@/components/arclight/TestimonialDeckPro";
import { WorkflowStepsSection } from "@/components/arclight/WorkflowStepsSection";
import { LOCAL_SERVICES } from "@/data/services";
import { getServicesWithFallback } from "@/lib/api";
import { usePageTitle } from "@/lib/metadata";

export function HomePage() {
  usePageTitle(
    "Home",
    "NetGuru Digital Service Centre — precision assistance for MP Online services, government job forms, entrance exams, college admissions, scholarships, and university registrations."
  );

  const [servicesCount, setServicesCount] = useState(LOCAL_SERVICES.length);

  useEffect(() => {
    let active = true;
    getServicesWithFallback().then((res) => {
      if (active && res.items.length > 0) {
        setServicesCount(res.items.length);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full bg-[#f7f7f7] text-[#393737] dark:bg-[#111111] dark:text-[#F6F5F2]">
      <PopcornAboutHero />
      <AnubiClientsWall />
      <ImpactStatsCard servicesCount={servicesCount} />
      <MissionVisionSection />
      <section
        aria-label="Applicant Testimonials"
        className="mx-auto max-w-[1200px] px-5 pt-4 pb-16 sm:px-8 sm:pb-24"
      >
        <TestimonialDeckPro />
      </section>
      <WorkflowStepsSection />
      <FaqSection />
    </div>
  );
}
