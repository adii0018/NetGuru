export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}

export function slugifyCategory(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeBaseUrl(rawUrl: string | undefined, fallback: string): string {
  const candidate = (rawUrl ?? "").trim().replace(/\/+$/, "");
  if (!candidate) {
    return fallback;
  }
  return candidate;
}
