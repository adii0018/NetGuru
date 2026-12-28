import { useEffect } from "react";

import { SHOP_DETAILS } from "@/lib/constants";

export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title =
      title === "Home"
        ? `${SHOP_DETAILS.englishName} — Bhawarkua, Indore`
        : `${title} | ${SHOP_DETAILS.englishName}`;

    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute("content", description);
      }
    }
  }, [title, description]);
}
