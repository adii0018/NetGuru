import { normalizeBaseUrl } from "@/lib/utils";

const envApiUrl = import.meta.env.VITE_API_URL ?? import.meta.env.NEXT_PUBLIC_API_URL ?? "";
const envSiteUrl = import.meta.env.VITE_SITE_URL ?? import.meta.env.NEXT_PUBLIC_SITE_URL ?? "";

export const SHOP_DETAILS = {
  hindiName: "नेटगुरू ऑनलाइन सर्विसेज़",
  englishName: "Netguru Online Services",
  tagline:
    "Online form filling, xerox aur money transfer ke liye trusted local center in Bhawarkua, Indore.",
  address:
    "Shop no 1, 70-71, Bhawarkua, Indrapuri Colony, Bhanwar Kuwa, Indore, Madhya Pradesh 452001",
  shortLocation: "Bhawarkua, Indrapuri Colony, Indore",
  phoneDisplay: "097555 28162",
  phoneE164: "+919755528162",
  phoneHref: "tel:+919755528162",
  whatsappHref:
    "https://wa.me/919755528162?text=Hello%20Netguru%20Online%20Services%2C%20I%20need%20help%20with%20a%20service.",
  hours: {
    monSat: "Monday to Saturday: 10:00 AM – 10:00 PM",
    sunday: "Sunday: 4:00 PM – 6:00 PM",
    compact: "Mon–Sat: 10:00 AM – 10:00 PM · Sun: 4:00 PM – 6:00 PM",
  },
  ratingValue: "4.3 / 5",
  reviewCount: 99,
  ratingLabel: "4.3 / 5 (99 Google Reviews)",
  disclaimer:
    "Charges and required documents vary by service. Please call or visit the shop to confirm before applying.",
  coreServices: [
    {
      id: "core-form-filling",
      title: "Online Form Filling & Apply Service",
      description:
        "Accurate assistance for MP Online, government recruitment forms, entrance exams, college admissions, and scholarship applications.",
    },
    {
      id: "core-xerox",
      title: "Xerox / Photocopy Service",
      description:
        "Fast black & white / document photocopying, crisp 200 DPI scanning, PDF formatting, and printouts for verification.",
    },
    {
      id: "core-money-transfer",
      title: "Domestic Money Transfer",
      description:
        "Reliable domestic money transfer assistance with instant confirmation slip and transparent counter support.",
    },
  ],
} as const;

const runtimeOrigin =
  typeof window !== "undefined" && window.location?.origin
    ? window.location.origin
    : "http://localhost:5173";

export const SITE_CONFIG = {
  name: "NetGuru",
  fullName: SHOP_DETAILS.englishName,
  tagline: SHOP_DETAILS.tagline,
  description: SHOP_DETAILS.tagline,
  siteUrl: normalizeBaseUrl(envSiteUrl, runtimeOrigin),
  apiBaseUrl: envApiUrl.trim().replace(/\/+$/, ""),
  apiV1Prefix: "/api/v1",
} as const;

export const SERVICE_CATEGORY_NAMES = [
  "Online Form Filling & Apply Service",
  "Xerox / Photocopy Service",
  "Domestic Money Transfer",
  "MP Online Services",
  "Government Job Forms",
  "Entrance Examination Forms",
  "College Admissions",
  "Scholarship Services",
  "University Registrations",
  "Other Digital Services",
] as const;

export const EXAM_CATEGORY_NAMES = [
  "Engineering Entrance",
  "Medical Entrance",
  "Government Recruitment",
  "Banking",
  "University Entrance",
] as const;
