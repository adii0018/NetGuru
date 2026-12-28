export interface ImportantPortalLink {
  label: string;
  url: string;
  domain: string;
}

export interface ImportantLinkCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  icon: "landmark" | "graduation-cap" | "id-card";
  links: ImportantPortalLink[];
}

export const IMPORTANT_LINKS_DISCLAIMER_PREFIX =
  "These links redirect to official government/exam portals. Need help filling a form? Visit Netguru Online Services, Bhawarkua or call";

export const IMPORTANT_LINKS_WHATSAPP_URL = "https://wa.me/919755528162";

export const IMPORTANT_LINK_CATEGORIES: ImportantLinkCategory[] = [
  {
    id: "mp-online-state",
    number: "01",
    title: "MP Online & State Services",
    subtitle: "MP citizen portals, certificates, Samagra e-KYC & land records",
    badge: "4 Official Portals",
    accentColor: "#2461FF",
    icon: "landmark",
    links: [
      {
        label: "MPOnline Portal",
        url: "https://www.mponline.gov.in",
        domain: "mponline.gov.in",
      },
      {
        label: "MP e-District (Caste/Income/Domicile)",
        url: "https://mpedistrict.gov.in",
        domain: "mpedistrict.gov.in",
      },
      {
        label: "Samagra Portal (e-KYC/ID)",
        url: "https://samagra.gov.in",
        domain: "samagra.gov.in",
      },
      {
        label: "MP Bhulekh (Khasra/Khatauni)",
        url: "https://mpbhulekh.gov.in",
        domain: "mpbhulekh.gov.in",
      },
    ],
  },
  {
    id: "exams-admissions",
    number: "02",
    title: "Exams & Admissions (MP & Indore)",
    subtitle: "Competitive exams, DAVV university updates & college counseling",
    badge: "6 Official Portals",
    accentColor: "#FF6B00",
    icon: "graduation-cap",
    links: [
      {
        label: "MPESB (Vyapam)",
        url: "https://esb.mp.gov.in",
        domain: "esb.mp.gov.in",
      },
      {
        label: "MPPSC",
        url: "https://mppsc.mp.gov.in",
        domain: "mppsc.mp.gov.in",
      },
      {
        label: "DAVV Indore",
        url: "https://www.dauniv.ac.in",
        domain: "dauniv.ac.in",
      },
      {
        label: "ePravesh (College Admission)",
        url: "https://epravesh.mponline.gov.in",
        domain: "epravesh.mponline.gov.in",
      },
      {
        label: "SSC Official",
        url: "https://ssc.gov.in",
        domain: "ssc.gov.in",
      },
      {
        label: "NTA (JEE/NEET/CUET)",
        url: "https://nta.ac.in",
        domain: "nta.ac.in",
      },
    ],
  },
  {
    id: "daily-central-govt",
    number: "03",
    title: "Daily Use & Central Govt. Services",
    subtitle: "Identity documents, transport, travel, tax & PF portals",
    badge: "7 Official Portals",
    accentColor: "#00bb7f",
    icon: "id-card",
    links: [
      {
        label: "Aadhaar (myAadhaar)",
        url: "https://myaadhaar.uidai.gov.in",
        domain: "myaadhaar.uidai.gov.in",
      },
      {
        label: "DigiLocker",
        url: "https://www.digilocker.gov.in",
        domain: "digilocker.gov.in",
      },
      {
        label: "PAN / Income Tax Portal",
        url: "https://www.incometax.gov.in",
        domain: "incometax.gov.in",
      },
      {
        label: "Parivahan (DL / RC)",
        url: "https://parivahan.gov.in",
        domain: "parivahan.gov.in",
      },
      {
        label: "Passport Seva",
        url: "https://www.passportindia.gov.in",
        domain: "passportindia.gov.in",
      },
      {
        label: "IRCTC (Train Booking)",
        url: "https://www.irctc.co.in",
        domain: "irctc.co.in",
      },
      {
        label: "EPFO (PF Services)",
        url: "https://www.epfindia.gov.in",
        domain: "epfindia.gov.in",
      },
    ],
  },
];
