import {
  Award,
  BadgeCheck,
  BookOpenCheck,
  Briefcase,
  Building2,
  Compass,
  FileCheck2,
  GlobeLock,
  GraduationCap,
  IdCard,
  Landmark,
  Layers,
  Library,
  Lock,
  Printer,
  School,
  ScrollText,
  ShieldCheck,
} from "lucide-react";

interface ServiceIconProps {
  name: string;
  className?: string;
}

const ICON_MAP = {
  "file-check-2": FileCheck2,
  landmark: Landmark,
  briefcase: Briefcase,
  "shield-check": ShieldCheck,
  "building-2": Building2,
  "graduation-cap": GraduationCap,
  "book-open-check": BookOpenCheck,
  school: School,
  compass: Compass,
  award: Award,
  "badge-check": BadgeCheck,
  library: Library,
  "scroll-text": ScrollText,
  "id-card": IdCard,
  printer: Printer,
  "globe-lock": GlobeLock,
  lock: Lock,
} as const;

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  const IconComponent = ICON_MAP[name as keyof typeof ICON_MAP] ?? Layers;
  return <IconComponent className={className} aria-hidden="true" />;
}
