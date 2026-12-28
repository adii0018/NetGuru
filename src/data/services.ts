import type {
  ExamCategoryItem,
  ExamItem,
  PortalCategoryItem,
  PortalItem,
  ServiceCategoryItem,
  ServiceItem,
  ValuePillar,
  WorkflowStep,
} from "@/types";

/**
 * Local development fallback data used ONLY when NEXT_PUBLIC_API_URL is unset
 * or unreachable. Live production deployments read directly from the FastAPI backend.
 */
export const LOCAL_SERVICE_CATEGORIES: ServiceCategoryItem[] = [
  {
    slug: "mp-online-services",
    name: "MP Online Services",
    description:
      "Authorized MP Online kiosk workflows including state certificates, utility payments, and citizen applications.",
    service_count: 2,
    display_order: 1,
  },
  {
    slug: "government-job-forms",
    name: "Government Job Forms",
    description:
      "Accurate OTR profile creation, form verification, photo/signature resizing, and fee support for recruitment portals.",
    service_count: 3,
    display_order: 2,
  },
  {
    slug: "entrance-examination-forms",
    name: "Entrance Examination Forms",
    description:
      "Structured registration, category document formatting, and admit card assistance for national and state tests.",
    service_count: 2,
    display_order: 3,
  },
  {
    slug: "college-admissions",
    name: "College Admissions",
    description:
      "MP e-Pravesh counseling registration, choice locking, and college admission verification printouts.",
    service_count: 2,
    display_order: 4,
  },
  {
    slug: "scholarship-services",
    name: "Scholarship Services",
    description:
      "Central NSP and Madhya Pradesh state scholarship applications, renewals, and e-KYC guidance.",
    service_count: 2,
    display_order: 5,
  },
  {
    slug: "university-registrations",
    name: "University Registrations",
    description:
      "University enrollment, semester examination forms, revaluation, and migration certificate portals.",
    service_count: 2,
    display_order: 6,
  },
  {
    slug: "other-digital-services",
    name: "Other Digital Services",
    description:
      "PAN card and Passport Seva online assistance, specification scanning, PDF optimization, and printing.",
    service_count: 2,
    display_order: 7,
  },
];

export const LOCAL_SERVICES: ServiceItem[] = [
  {
    id: "srv-mp-domicile-income",
    name: "MP Domicile & Income Certificate Application",
    category: "MP Online Services",
    category_slug: "mp-online-services",
    description:
      "Online application and status tracking support for Madhya Pradesh domicile, income, and caste certificates via MP Online.",
    icon: "file-check-2",
    is_active: true,
    display_order: 1,
  },
  {
    id: "srv-mp-citizen-services",
    name: "MP Online Citizen & Utility Services",
    category: "MP Online Services",
    category_slug: "mp-online-services",
    description:
      "Assistance with electricity bill payments, municipal applications, and state e-governance portal submissions.",
    icon: "landmark",
    is_active: true,
    display_order: 2,
  },
  {
    id: "srv-mpesb-mppsc-forms",
    name: "MPESB & MPPSC Recruitment Forms",
    category: "Government Job Forms",
    category_slug: "government-job-forms",
    description:
      "Profile registration and online application assistance for MPESB and MPPSC state recruitment examinations.",
    icon: "briefcase",
    is_active: true,
    display_order: 3,
  },
  {
    id: "srv-ssc-upsc-forms",
    name: "SSC & UPSC Online Applications",
    category: "Government Job Forms",
    category_slug: "government-job-forms",
    description:
      "OTR registration, form verification, and specification-compliant photo/signature uploads for SSC and UPSC.",
    icon: "shield-check",
    is_active: true,
    display_order: 4,
  },
  {
    id: "srv-rrb-banking-forms",
    name: "Railway (RRB) & Banking Job Forms",
    category: "Government Job Forms",
    category_slug: "government-job-forms",
    description:
      "Application support for Indian Railways RRB, IBPS, and SBI recruitment notifications.",
    icon: "building-2",
    is_active: true,
    display_order: 5,
  },
  {
    id: "srv-jee-neet-forms",
    name: "JEE Main & NEET UG Registration",
    category: "Entrance Examination Forms",
    category_slug: "entrance-examination-forms",
    description:
      "Complete NTA form submission support, category certificate formatting, and admit card printing for JEE Main and NEET UG.",
    icon: "graduation-cap",
    is_active: true,
    display_order: 6,
  },
  {
    id: "srv-cuet-entrance-forms",
    name: "CUET UG / PG Entrance Registration",
    category: "Entrance Examination Forms",
    category_slug: "entrance-examination-forms",
    description:
      "Subject mapping, university selection, and NTA CUET application submission assistance.",
    icon: "book-open-check",
    is_active: true,
    display_order: 7,
  },
  {
    id: "srv-epravesh-admissions",
    name: "MP e-Pravesh College Counseling",
    category: "College Admissions",
    category_slug: "college-admissions",
    description:
      "Undergraduate and postgraduate college admission registration, choice filling, and allotment letter printing on MP e-Pravesh.",
    icon: "school",
    is_active: true,
    display_order: 8,
  },
  {
    id: "srv-technical-counseling",
    name: "Technical & Professional Course Counseling",
    category: "College Admissions",
    category_slug: "college-admissions",
    description:
      "DTE MP and university-level counseling registration and document verification guidance.",
    icon: "compass",
    is_active: true,
    display_order: 9,
  },
  {
    id: "srv-mp-scholarship",
    name: "MP Scholarship Portal Applications",
    category: "Scholarship Services",
    category_slug: "scholarship-services",
    description:
      "Fresh and renewal scholarship submissions for Post-Matric, MPTAAS, Gaon Ki Beti, and Pratibha Kiran schemes.",
    icon: "award",
    is_active: true,
    display_order: 10,
  },
  {
    id: "srv-nsp-scholarship",
    name: "National Scholarship Portal (NSP) Support",
    category: "Scholarship Services",
    category_slug: "scholarship-services",
    description:
      "Central sector scholarship registration, OTR setup, and institute verification printouts on NSP.",
    icon: "badge-check",
    is_active: true,
    display_order: 11,
  },
  {
    id: "srv-rgpv-bu-exam-forms",
    name: "University Enrollment & Exam Forms",
    category: "University Registrations",
    category_slug: "university-registrations",
    description:
      "Enrollment, semester exam form submission, and revaluation applications for RGPV, Barkatullah University, and Samarth portals.",
    icon: "library",
    is_active: true,
    display_order: 12,
  },
  {
    id: "srv-migration-provisional",
    name: "Migration & Degree Portal Applications",
    category: "University Registrations",
    category_slug: "university-registrations",
    description:
      "Online applications for university migration certificates, transcripts, and provisional degrees.",
    icon: "scroll-text",
    is_active: true,
    display_order: 13,
  },
  {
    id: "srv-pan-passport-assistance",
    name: "PAN Card & Passport Seva Assistance",
    category: "Other Digital Services",
    category_slug: "other-digital-services",
    description:
      "Online appointment booking and application assistance for new PAN cards, corrections, and Passport Seva.",
    icon: "id-card",
    is_active: true,
    display_order: 14,
  },
  {
    id: "srv-printing-scanning",
    name: "Document Scanning, PDF & Print Services",
    category: "Other Digital Services",
    category_slug: "other-digital-services",
    description:
      "High-resolution document scanning, portal-specific KB/DPI resizing, resume formatting, and color printing.",
    icon: "printer",
    is_active: true,
    display_order: 15,
  },
];

export const LOCAL_PORTAL_CATEGORIES: PortalCategoryItem[] = [
  { slug: "state-e-governance-mp-online", name: "State e-Governance & MP Online", portal_count: 1, display_order: 1 },
  { slug: "state-recruitment", name: "State Recruitment", portal_count: 2, display_order: 2 },
  { slug: "central-government-recruitment", name: "Central Government Recruitment", portal_count: 3, display_order: 3 },
  { slug: "entrance-examinations", name: "Entrance Examinations", portal_count: 4, display_order: 4 },
  { slug: "railway-recruitment", name: "Railway Recruitment", portal_count: 2, display_order: 5 },
  { slug: "banking-examinations", name: "Banking Examinations", portal_count: 2, display_order: 6 },
  { slug: "university-college-admissions", name: "University & College Admissions", portal_count: 4, display_order: 7 },
  { slug: "scholarship-portals", name: "Scholarship Portals", portal_count: 2, display_order: 8 },
];

export const LOCAL_PORTALS: PortalItem[] = [
  {
    id: "portal-mp-online",
    name: "MPOnline Limited Official Portal",
    short_name: "MP Online",
    category: "State e-Governance & MP Online",
    category_slug: "state-e-governance-mp-online",
    official_url: "https://mponline.gov.in",
    authority: "Government of Madhya Pradesh & TCS JV",
    description: "Official Madhya Pradesh citizen service delivery, university services, and state form submission portal.",
    is_verified: true,
    display_order: 1,
  },
  {
    id: "portal-mpesb",
    name: "Madhya Pradesh Employees Selection Board",
    short_name: "MPESB",
    category: "State Recruitment",
    category_slug: "state-recruitment",
    official_url: "https://esb.mp.gov.in/",
    authority: "Government of Madhya Pradesh",
    description: "Official portal for Madhya Pradesh state recruitment tests, entrance exams, admit cards, and results.",
    is_verified: true,
    display_order: 2,
  },
  {
    id: "portal-mppsc",
    name: "Madhya Pradesh Public Service Commission",
    short_name: "MPPSC",
    category: "State Recruitment",
    category_slug: "state-recruitment",
    official_url: "https://mppsc.mp.gov.in",
    authority: "MPPSC, Government of Madhya Pradesh",
    description: "Official portal for Madhya Pradesh State Service, Engineering Service, and state gazetted recruitment notices.",
    is_verified: true,
    display_order: 3,
  },
  {
    id: "portal-ssc",
    name: "Staff Selection Commission",
    short_name: "SSC",
    category: "Central Government Recruitment",
    category_slug: "central-government-recruitment",
    official_url: "https://ssc.gov.in",
    authority: "Government of India",
    description: "Official SSC portal for One Time Registration (OTR), CGL, CHSL, MTS, GD, and central recruitment notifications.",
    is_verified: true,
    display_order: 4,
  },
  {
    id: "portal-upsc",
    name: "Union Public Service Commission",
    short_name: "UPSC",
    category: "Central Government Recruitment",
    category_slug: "central-government-recruitment",
    official_url: "https://www.upsc.gov.in",
    authority: "Union Public Service Commission, India",
    description: "Official UPSC website for Civil Services, NDA, CDS, IES, and central recruitment examinations.",
    is_verified: true,
    display_order: 5,
  },
  {
    id: "portal-nta",
    name: "National Testing Agency",
    short_name: "NTA",
    category: "Entrance Examinations",
    category_slug: "entrance-examinations",
    official_url: "https://nta.ac.in",
    authority: "Ministry of Education, Government of India",
    description: "Central portal for national higher education entrance examinations and public testing notices.",
    is_verified: true,
    display_order: 6,
  },
  {
    id: "portal-rrb-apply",
    name: "Railway Recruitment Board Online Application Portal",
    short_name: "RRB Apply",
    category: "Railway Recruitment",
    category_slug: "railway-recruitment",
    official_url: "https://www.rrbapply.gov.in",
    authority: "Ministry of Railways, Government of India",
    description: "Unified Railway Recruitment Board portal for CEN online registration and application submissions.",
    is_verified: true,
    display_order: 7,
  },
  {
    id: "portal-ibps",
    name: "Institute of Banking Personnel Selection",
    short_name: "IBPS",
    category: "Banking Examinations",
    category_slug: "banking-examinations",
    official_url: "https://www.ibps.in",
    authority: "IBPS",
    description: "Official portal for IBPS PO, Clerk, SO, and Regional Rural Bank (RRB) recruitment examinations.",
    is_verified: true,
    display_order: 8,
  },
  {
    id: "portal-mp-epravesh",
    name: "MP Higher Education e-Pravesh Portal",
    short_name: "MP e-Pravesh",
    category: "University & College Admissions",
    category_slug: "university-college-admissions",
    official_url: "https://epravesh.highereducation.mp.gov.in/",
    authority: "Department of Higher Education, Govt. of MP",
    description: "Official Madhya Pradesh centralized online college admission and counseling portal for UG and PG courses.",
    is_verified: true,
    display_order: 9,
  },
  {
    id: "portal-nsp",
    name: "National Scholarship Portal",
    short_name: "NSP",
    category: "Scholarship Portals",
    category_slug: "scholarship-portals",
    official_url: "https://scholarships.gov.in",
    authority: "Government of India",
    description: "Official central scholarship portal for Pre-Matric, Post-Matric, and Merit-cum-Means central schemes.",
    is_verified: true,
    display_order: 10,
  },
  {
    id: "portal-mp-scholarship",
    name: "MP Tribal & State Scholarship Portal (MPTAAS)",
    short_name: "MP MPTAAS Scholarship",
    category: "Scholarship Portals",
    category_slug: "scholarship-portals",
    official_url: "https://www.tribal.mp.gov.in/MPTAAS",
    authority: "Government of Madhya Pradesh",
    description: "Official Madhya Pradesh MPTAAS portal for SC, ST, OBC post-matric scholarships and Awas Sahayata schemes.",
    is_verified: true,
    display_order: 11,
  },
];

export const LOCAL_EXAM_CATEGORIES: ExamCategoryItem[] = [
  { slug: "engineering-entrance", name: "Engineering Entrance", exam_count: 1, display_order: 1 },
  { slug: "medical-entrance", name: "Medical Entrance", exam_count: 1, display_order: 2 },
  { slug: "government-recruitment", name: "Government Recruitment", exam_count: 6, display_order: 3 },
  { slug: "banking", name: "Banking", exam_count: 2, display_order: 4 },
  { slug: "university-entrance", name: "University Entrance", exam_count: 1, display_order: 5 },
];

export const LOCAL_EXAMS: ExamItem[] = [
  {
    id: "exam-jee-main",
    name: "Joint Entrance Examination (Main)",
    short_name: "JEE Main",
    category: "Engineering Entrance",
    category_slug: "engineering-entrance",
    conducting_body: "National Testing Agency (NTA)",
    level: "National",
    description:
      "National-level engineering entrance test for B.E./B.Tech, B.Arch, and B.Planning admissions to NITs, IIITs, CFTIs, and qualifying stage for JEE Advanced.",
    official_portal_url: "https://jeemain.nta.nic.in",
    schedule_note:
      "Refer to the official NTA JEE Main portal for verified cycle notifications, registration windows, and admit card dates.",
    is_active: true,
    display_order: 1,
  },
  {
    id: "exam-neet-ug",
    name: "National Eligibility cum Entrance Test (UG)",
    short_name: "NEET UG",
    category: "Medical Entrance",
    category_slug: "medical-entrance",
    conducting_body: "National Testing Agency (NTA)",
    level: "National",
    description:
      "National entrance examination for undergraduate medical, dental, AYUSH, and allied health science admissions across India.",
    official_portal_url: "https://neet.nta.nic.in",
    schedule_note:
      "Refer to the official NTA NEET UG portal for verified information bulletins, application schedules, and exam dates.",
    is_active: true,
    display_order: 2,
  },
  {
    id: "exam-upsc-cse",
    name: "UPSC Civil Services Examination",
    short_name: "UPSC CSE",
    category: "Government Recruitment",
    category_slug: "government-recruitment",
    conducting_body: "Union Public Service Commission (UPSC)",
    level: "National",
    description:
      "All-India competitive recruitment examination for IAS, IPS, IFS, and Central Civil Services conducted in Preliminary, Mains, and Interview stages.",
    official_portal_url: "https://www.upsc.gov.in",
    schedule_note:
      "Refer to the official UPSC website and examination calendar for verified notification and application dates.",
    is_active: true,
    display_order: 3,
  },
  {
    id: "exam-ssc-cgl",
    name: "SSC Combined Graduate Level Examination",
    short_name: "SSC CGL",
    category: "Government Recruitment",
    category_slug: "government-recruitment",
    conducting_body: "Staff Selection Commission (SSC)",
    level: "National",
    description:
      "National recruitment examination for Group B and Group C posts across central ministries, departments, and government organizations.",
    official_portal_url: "https://ssc.gov.in",
    schedule_note:
      "Refer to the official SSC portal for verified exam calendars, OTR instructions, and recruitment notifications.",
    is_active: true,
    display_order: 4,
  },
  {
    id: "exam-mpesb-recruitment",
    name: "MPESB State Recruitment Examinations",
    short_name: "MPESB Exams",
    category: "Government Recruitment",
    category_slug: "government-recruitment",
    conducting_body: "Madhya Pradesh Employees Selection Board (MPESB)",
    level: "State",
    description:
      "Madhya Pradesh state recruitment tests including Group-2, Group-4, Police Constable, Patwari, and Teacher Eligibility Tests.",
    official_portal_url: "https://esb.mp.gov.in/",
    schedule_note:
      "Refer to the official MPESB portal for verified rulebooks, exam schedules, and admit card releases.",
    is_active: true,
    display_order: 5,
  },
  {
    id: "exam-ibps-po-clerk",
    name: "IBPS CRP PO / Clerk / RRB Examinations",
    short_name: "IBPS CRP",
    category: "Banking",
    category_slug: "banking",
    conducting_body: "Institute of Banking Personnel Selection (IBPS)",
    level: "National",
    description:
      "Common Recruitment Process for Probationary Officers, Clerks (CSA), Specialist Officers, and Regional Rural Bank officers.",
    official_portal_url: "https://www.ibps.in",
    schedule_note:
      "Refer to the official IBPS portal for verified annual calendar notices and application links.",
    is_active: true,
    display_order: 6,
  },
  {
    id: "exam-cuet-ug",
    name: "Common University Entrance Test (CUET UG / PG)",
    short_name: "CUET",
    category: "University Entrance",
    category_slug: "university-entrance",
    conducting_body: "National Testing Agency (NTA)",
    level: "National",
    description:
      "Single-window national entrance examination for undergraduate and postgraduate admissions in Central and participating universities.",
    official_portal_url: "https://cuet.nta.nic.in/",
    schedule_note:
      "Refer to the official NTA CUET portal for verified subject syllabi, participating universities, and application schedules.",
    is_active: true,
    display_order: 7,
  },
];

export const WHY_CHOOSE_PILLARS: ValuePillar[] = [
  {
    id: "pillar-accuracy",
    title: "Specification-First Form Accuracy",
    description:
      "Every photograph, signature, DPI crop, and category document is formatted to match official portal guidelines before submission.",
    icon: "shield-check",
    metricLabel: "01 / Precision",
  },
  {
    id: "pillar-verified",
    title: "Verified Official Portals Only",
    description:
      "Applications are routed strictly through authentic government, examination board, and university portals—never unverified third-party mirrors.",
    icon: "globe-lock",
    metricLabel: "02 / Authenticity",
  },
  {
    id: "pillar-guidance",
    title: "Structured Document Readiness",
    description:
      "Clear pre-submission checklists help students and citizens avoid last-minute portal rejections and incomplete uploads.",
    icon: "file-check-2",
    metricLabel: "03 / Clarity",
  },
  {
    id: "pillar-privacy",
    title: "Respectful Privacy Hygiene",
    description:
      "Sensitive identity documents are handled only during assisted workflows with no unnecessary public retention.",
    icon: "lock",
    metricLabel: "04 / Privacy",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Select Service & Verify Eligibility",
    description:
      "Identify the exact MP Online, recruitment, entrance exam, or university portal workflow and review official notification criteria.",
  },
  {
    step: "02",
    title: "Format Documents to Portal Specs",
    description:
      "Prepare compliant PDFs, passport photographs, signatures, and category certificates at exact portal KB and DPI dimensions.",
  },
  {
    step: "03",
    title: "Review, Submit & Archive Receipt",
    description:
      "Double-check every form field prior to final lock and receive clean print/PDF confirmation for future admit card or counseling steps.",
  },
];
