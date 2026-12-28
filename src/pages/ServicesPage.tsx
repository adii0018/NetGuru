import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { VisualGridHero } from "@/components/heroes/VisualGridHero";
import { CTASection } from "@/components/sections/CTASection";
import { ImportantLinksSection } from "@/components/sections/ImportantLinksSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { LOCAL_SERVICE_CATEGORIES, LOCAL_SERVICES } from "@/data/services";
import { getServicesWithFallback } from "@/lib/api";
import { usePageTitle } from "@/lib/metadata";
import type { DataOrigin, ServiceCategoryItem, ServiceItem } from "@/types";

export function ServicesPage() {
  usePageTitle(
    "All Services",
    "Browse NetGuru services across MP Online, government job forms, entrance exams, college admissions, scholarships, university registrations, and digital documentation."
  );

  const [searchParams] = useSearchParams();
  const paramCategory = searchParams.get("category") ?? "all";
  const paramSearch = searchParams.get("search") ?? "";

  const [selectedCategory, setSelectedCategory] = useState(paramCategory);
  const [searchQuery, setSearchQuery] = useState(paramSearch);
  const [services, setServices] = useState<ServiceItem[]>(LOCAL_SERVICES);
  const [categories, setCategories] = useState<ServiceCategoryItem[]>(LOCAL_SERVICE_CATEGORIES);
  const [source, setSource] = useState<DataOrigin>("local-fallback");

  useEffect(() => {
    let active = true;
    getServicesWithFallback().then((res) => {
      if (active) {
        setServices(res.items);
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
      <VisualGridHero
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onSelectCategory={setSelectedCategory}
        onSearchChange={setSearchQuery}
      />
      <ImportantLinksSection />
      <ServicesSection
        services={services}
        categories={categories}
        source={source}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onSelectCategory={setSelectedCategory}
        onSearchChange={setSearchQuery}
      />
      <CTASection />
    </>
  );
}
