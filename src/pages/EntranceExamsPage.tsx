import { useEffect, useState } from "react";

import { AnimatedTypographyHero } from "@/components/heroes/AnimatedTypographyHero";
import { CTASection } from "@/components/sections/CTASection";
import { ExamsDirectorySection } from "@/components/sections/ExamsDirectorySection";
import { LOCAL_EXAM_CATEGORIES, LOCAL_EXAMS } from "@/data/services";
import { getExamsWithFallback } from "@/lib/api";
import { usePageTitle } from "@/lib/metadata";
import type { DataOrigin, ExamCategoryItem, ExamItem } from "@/types";

export function EntranceExamsPage() {
  usePageTitle(
    "Entrance Examinations",
    "Explore verified examination information across Engineering Entrance, Medical Entrance, Government Recruitment, Banking, and University Entrance streams."
  );

  const [exams, setExams] = useState<ExamItem[]>(LOCAL_EXAMS);
  const [categories, setCategories] = useState<ExamCategoryItem[]>(LOCAL_EXAM_CATEGORIES);
  const [source, setSource] = useState<DataOrigin>("local-fallback");

  useEffect(() => {
    let active = true;
    getExamsWithFallback().then((res) => {
      if (active) {
        setExams(res.items);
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
      <AnimatedTypographyHero />
      <ExamsDirectorySection exams={exams} categories={categories} source={source} />
      <CTASection />
    </>
  );
}
