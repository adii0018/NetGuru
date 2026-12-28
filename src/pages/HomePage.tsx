import { useEffect, useState } from "react";

import { ArclightHero } from "@/components/arclight/ArclightHero";
import { FaqSection } from "@/components/arclight/FaqSection";
import { FeaturesBento } from "@/components/arclight/FeaturesBento";
import { ImpactStatsCard } from "@/components/arclight/ImpactStatsCard";
import { PortalsMarquee } from "@/components/arclight/PortalsMarquee";
import { ServicePlansSection } from "@/components/arclight/ServicePlansSection";
import { TestimonialsGridSection } from "@/components/arclight/TestimonialsGridSection";
import { TrustedPortalsStrip } from "@/components/arclight/TrustedPortalsStrip";
import { WorkflowStepsSection } from "@/components/arclight/WorkflowStepsSection";
import { LOCAL_SERVICES } from "@/data/services";
import { getServicesWithFallback } from "@/lib/api";
import { usePageTitle } from "@/lib/metadata";
import type { ServiceItem } from "@/types";

export function HomePage() {
  usePageTitle(
    "Home",
    "NetGuru Digital Service Centre — precision assistance for MP Online services, government job forms, entrance exams, college admissions, scholarships, and university registrations."
  );

  const [services, setServices] = useState<ServiceItem[]>(LOCAL_SERVICES);

  useEffect(() => {
    let active = true;
    getServicesWithFallback().then((res) => {
      if (active && res.items.length > 0) {
        setServices(res.items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <ArclightHero />
      <TrustedPortalsStrip />
      <FeaturesBento />
      <WorkflowStepsSection />
      <PortalsMarquee />
      <ImpactStatsCard servicesCount={services.length} />
      <TestimonialsGridSection />
      <ServicePlansSection />
      <FaqSection />
    </>
  );
}
