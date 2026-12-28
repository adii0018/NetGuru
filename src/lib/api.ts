import {
  LOCAL_EXAM_CATEGORIES,
  LOCAL_EXAMS,
  LOCAL_PORTAL_CATEGORIES,
  LOCAL_PORTALS,
  LOCAL_SERVICE_CATEGORIES,
  LOCAL_SERVICES,
} from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";
import type {
  APIResponse,
  CatalogResult,
  ContactDeliveryReceipt,
  ContactRequestPayload,
  ErrorResponse,
  ExamCategoryItem,
  ExamItem,
  HealthStatus,
  PaginatedResponse,
  PortalCategoryItem,
  PortalItem,
  ServiceCategoryItem,
  ServiceItem,
} from "@/types";

export class ApiClientError extends Error {
  status: number;
  code: string;
  details: unknown;

  constructor(message: string, status: number, code = "API_ERROR", details: unknown = null) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function buildApiUrl(path: string, query?: Record<string, string | number | boolean | undefined>): string {
  if (!SITE_CONFIG.apiBaseUrl) {
    throw new ApiClientError(
      "NEXT_PUBLIC_API_URL is not configured.",
      0,
      "API_URL_NOT_CONFIGURED"
    );
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${SITE_CONFIG.apiBaseUrl}${SITE_CONFIG.apiV1Prefix}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

async function requestJson<T>(
  path: string,
  options: RequestInit & {
    query?: Record<string, string | number | boolean | undefined>;
    timeoutMs?: number;
  } = {}
): Promise<T> {
  const { query, timeoutMs = 8000, headers, ...init } = options;
  const endpoint = buildApiUrl(path, query);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(endpoint, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      signal: controller.signal,
      cache: "no-store",
    });

    const payload = (await response.json().catch(() => null)) as T | ErrorResponse | null;

    if (!response.ok) {
      const errorBody = payload as ErrorResponse | null;
      throw new ApiClientError(
        errorBody?.error?.message ?? `Request failed with status ${response.status}.`,
        response.status,
        errorBody?.error?.code ?? "HTTP_ERROR",
        errorBody?.error?.details ?? null
      );
    }

    if (!payload) {
      throw new ApiClientError("Empty response received from NetGuru API.", response.status, "EMPTY_RESPONSE");
    }

    return payload as T;
  } catch (err) {
    if (err instanceof ApiClientError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiClientError("Backend request timed out.", 408, "REQUEST_TIMEOUT");
    }
    throw new ApiClientError("Unable to reach the NetGuru backend API.", 0, "NETWORK_ERROR");
  } finally {
    clearTimeout(timer);
  }
}

export function isBackendConfigured(): boolean {
  return Boolean(SITE_CONFIG.apiBaseUrl);
}

export async function fetchHealth(): Promise<APIResponse<HealthStatus>> {
  return requestJson<APIResponse<HealthStatus>>("/health");
}

export async function fetchServices(params?: {
  category?: string;
  search?: string;
  active_only?: boolean;
  page?: number;
  page_size?: number;
}): Promise<PaginatedResponse<ServiceItem>> {
  return requestJson<PaginatedResponse<ServiceItem>>("/services", { query: params });
}

export async function fetchServiceCategories(): Promise<APIResponse<ServiceCategoryItem[]>> {
  return requestJson<APIResponse<ServiceCategoryItem[]>>("/services/categories");
}

export async function fetchServiceById(serviceId: string): Promise<APIResponse<ServiceItem>> {
  return requestJson<APIResponse<ServiceItem>>(`/services/${encodeURIComponent(serviceId)}`);
}

export async function fetchPortals(params?: {
  category?: string;
  search?: string;
  page?: number;
  page_size?: number;
}): Promise<PaginatedResponse<PortalItem>> {
  return requestJson<PaginatedResponse<PortalItem>>("/portals", { query: params });
}

export async function fetchPortalCategories(): Promise<APIResponse<PortalCategoryItem[]>> {
  return requestJson<APIResponse<PortalCategoryItem[]>>("/portals/categories");
}

export async function fetchExams(params?: {
  category?: string;
  conducting_body?: string;
  search?: string;
  page?: number;
  page_size?: number;
}): Promise<PaginatedResponse<ExamItem>> {
  return requestJson<PaginatedResponse<ExamItem>>("/exams", { query: params });
}

export async function fetchExamCategories(): Promise<APIResponse<ExamCategoryItem[]>> {
  return requestJson<APIResponse<ExamCategoryItem[]>>("/exams/categories");
}

export async function submitContactEnquiry(
  payload: ContactRequestPayload
): Promise<APIResponse<ContactDeliveryReceipt>> {
  return requestJson<APIResponse<ContactDeliveryReceipt>>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getServicesWithFallback(): Promise<CatalogResult<ServiceItem, ServiceCategoryItem>> {
  if (!isBackendConfigured()) {
    return {
      items: LOCAL_SERVICES,
      categories: LOCAL_SERVICE_CATEGORIES,
      source: "local-fallback",
    };
  }
  try {
    const [itemsRes, categoriesRes] = await Promise.all([
      fetchServices({ page: 1, page_size: 50 }),
      fetchServiceCategories(),
    ]);
    return {
      items: itemsRes.data,
      categories: categoriesRes.data,
      source: "api",
    };
  } catch {
    return {
      items: LOCAL_SERVICES,
      categories: LOCAL_SERVICE_CATEGORIES,
      source: "local-fallback",
    };
  }
}

export async function getPortalsWithFallback(): Promise<CatalogResult<PortalItem, PortalCategoryItem>> {
  if (!isBackendConfigured()) {
    return {
      items: LOCAL_PORTALS,
      categories: LOCAL_PORTAL_CATEGORIES,
      source: "local-fallback",
    };
  }
  try {
    const [itemsRes, categoriesRes] = await Promise.all([
      fetchPortals({ page: 1, page_size: 50 }),
      fetchPortalCategories(),
    ]);
    return {
      items: itemsRes.data,
      categories: categoriesRes.data,
      source: "api",
    };
  } catch {
    return {
      items: LOCAL_PORTALS,
      categories: LOCAL_PORTAL_CATEGORIES,
      source: "local-fallback",
    };
  }
}

export async function getExamsWithFallback(): Promise<CatalogResult<ExamItem, ExamCategoryItem>> {
  if (!isBackendConfigured()) {
    return {
      items: LOCAL_EXAMS,
      categories: LOCAL_EXAM_CATEGORIES,
      source: "local-fallback",
    };
  }
  try {
    const [itemsRes, categoriesRes] = await Promise.all([
      fetchExams({ page: 1, page_size: 50 }),
      fetchExamCategories(),
    ]);
    return {
      items: itemsRes.data,
      categories: categoriesRes.data,
      source: "api",
    };
  } catch {
    return {
      items: LOCAL_EXAMS,
      categories: LOCAL_EXAM_CATEGORIES,
      source: "local-fallback",
    };
  }
}
