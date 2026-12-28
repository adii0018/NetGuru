import { useEffect, useState } from "react";

import { DarkContrastHero } from "@/components/heroes/DarkContrastHero";
import { CTASection } from "@/components/sections/CTASection";
import { PortalsDirectorySection } from "@/components/sections/PortalsDirectorySection";
import { LOCAL_PORTAL_CATEGORIES, LOCAL_PORTALS } from "@/data/services";
import { getPortalsWithFallback } from "@/lib/api";
import { usePageTitle } from "@/lib/metadata";
import type { DataOrigin, PortalCategoryItem, PortalItem } from "@/types";

export function GovernmentFormsPage() {
  usePageTitle(
    "Government Forms & Portals",
    "Verified official portal links for MP Online, MPESB, MPPSC, SSC, UPSC, NTA, Indian Railways RRB, IBPS, SBI, MP e-Pravesh, NSP, and university admissions."
  );

  const [portals, setPortals] = useState<PortalItem[]>(LOCAL_PORTALS);
  const [categories, setCategories] = useState<PortalCategoryItem[]>(LOCAL_PORTAL_CATEGORIES);
  const [source, setSource] = useState<DataOrigin>("local-fallback");

  useEffect(() => {
    let active = true;
    getPortalsWithFallback().then((res) => {
      if (active) {
        setPortals(res.items);
        setCategories(res.categories);
        setSource(res.source);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <DarkContrastHero />
      <PortalsDirectorySection portals={portals} categories={categories} source={source} />
      <CTASection />
    </>
  );
}
