export type DataOrigin = "api" | "local-fallback";

export interface PaginationMeta {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface APIResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta: PaginationMeta;
}

export interface ErrorDetail {
  code: string;
  message: string;
  details: unknown;
}

export interface ErrorResponse {
  success: false;
  error: ErrorDetail;
}

export interface HealthStatus {
  status: "healthy";
  app_name: string;
  version: string;
  environment: string;
  timestamp: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  category_slug: string;
  description: string;
  icon: string;
  is_active: boolean;
  display_order: number;
}

export interface ServiceCategoryItem {
  slug: string;
  name: string;
  description: string;
  service_count: number;
  display_order: number;
}

export interface PortalItem {
  id: string;
  name: string;
  short_name: string;
  category: string;
  category_slug: string;
  official_url: string;
  authority: string;
  description: string;
  is_verified: boolean;
  display_order: number;
}

export interface PortalCategoryItem {
  slug: string;
  name: string;
  portal_count: number;
  display_order: number;
}

export interface ExamItem {
  id: string;
  name: string;
  short_name: string;
  category: string;
  category_slug: string;
  conducting_body: string;
  level: "National" | "State";
  description: string;
  official_portal_url: string;
  schedule_note: string;
  is_active: boolean;
  display_order: number;
}

export interface ExamCategoryItem {
  slug: string;
  name: string;
  exam_count: number;
  display_order: number;
}

export interface ContactRequestPayload {
  name: string;
  mobile_number: string;
  service_enquiry: string;
  message: string;
}

export interface ContactDeliveryReceipt {
  validated: boolean;
  persisted: boolean;
  delivered: boolean;
  reference_id: string | null;
  normalized_mobile: string;
  service_enquiry: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  icon: string;
  metricLabel: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface CatalogResult<TItem, TCategory> {
  items: TItem[];
  categories: TCategory[];
  source: DataOrigin;
}
