export const MOCK_API_BASE = "https://investoxpert-mock-api.vercel.app";

export interface ApiBuilder {
  id: string;
  name: string;
  logo: string;
}

export interface ApiProject {
  id: string;
  name: string;
  builder: ApiBuilder;
  city: string;
  citySlug: string;
  locality: string;
  location: string;
  type: "residential" | "commercial" | "plot";
  priceMin: number;
  priceMax: number | null;
  priceLabel: string;
  bhk: number[];
  configurations: string[];
  configLabel: string;
  status: "new_launch" | "under_construction" | "ready_to_move";
  possessionDate: string | null;
  possessionLabel: string;
  roiScore: number;
  tags: string[];
  tagLabel: string | null;
  image: string;
  launchedAt: string;
  featured: boolean;
  reraRegistered: boolean;
}

export interface ApiProjectsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  sort: string;
  filters: Record<string, string>;
}

export interface ApiProjectsResponse {
  data: ApiProject[];
  meta: ApiProjectsMeta;
}

export interface ApiCity {
  slug: string;
  name: string;
  avgPricePerSqft: number;
  image: string;
  projectCount: number;
}

export interface ApiSuggestItem {
  type: "city" | "locality" | "builder" | "project";
  id: string;
  label: string;
  sublabel: string;
  params: Record<string, string>;
}

export interface ProjectsQueryParams {
  city?: string;
  type?: string;
  status?: string;
  tag?: string;
  bhk?: number;
  minPrice?: number;
  maxPrice?: number;
  featured?: boolean;
  q?: string;
  sort?: "newest" | "roi" | "price_asc" | "price_desc" | "possession";
  page?: number;
  limit?: number;
}

export function buildProjectsQueryString(params: ProjectsQueryParams): string {
  const sp = new URLSearchParams();
  if (params.city) sp.set("city", params.city);
  if (params.type) sp.set("type", params.type);
  if (params.status) sp.set("status", params.status);
  if (params.tag) sp.set("tag", params.tag);
  if (params.bhk !== undefined) sp.set("bhk", String(params.bhk));
  if (params.minPrice !== undefined) sp.set("minPrice", String(params.minPrice));
  if (params.maxPrice !== undefined) sp.set("maxPrice", String(params.maxPrice));
  if (params.featured) sp.set("featured", "true");
  if (params.q) sp.set("q", params.q);
  if (params.sort) sp.set("sort", params.sort);
  if (params.page !== undefined) sp.set("page", String(params.page));
  if (params.limit !== undefined) sp.set("limit", String(params.limit));
  return sp.toString();
}

export async function fetchProjects(
  params: ProjectsQueryParams = {},
  init?: RequestInit
): Promise<ApiProjectsResponse> {
  const qs = buildProjectsQueryString(params);
  const url = `${MOCK_API_BASE}/api/projects${qs ? `?${qs}` : ""}`;
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(`Failed to fetch projects (${res.status})`);
  }
  return res.json();
}

export async function fetchProjectById(
  id: string,
  init?: RequestInit
): Promise<ApiProject> {
  const res = await fetch(`${MOCK_API_BASE}/api/projects/${encodeURIComponent(id)}`, init);
  if (!res.ok) {
    throw new Error(`Failed to fetch project "${id}" (${res.status})`);
  }
  const json = (await res.json()) as { data: ApiProject };
  return json.data;
}

export async function fetchCities(init?: RequestInit): Promise<ApiCity[]> {
  const res = await fetch(`${MOCK_API_BASE}/api/cities`, init);
  if (!res.ok) {
    throw new Error(`Failed to fetch cities (${res.status})`);
  }
  const json = (await res.json()) as { data: ApiCity[] };
  return json.data;
}

export async function fetchSuggestions(
  q: string,
  limit = 8,
  signal?: AbortSignal
): Promise<ApiSuggestItem[]> {
  const trimmed = q.trim();
  if (trimmed.length < 2) return [];
  const sp = new URLSearchParams({ q: trimmed, limit: String(limit) });
  const res = await fetch(`${MOCK_API_BASE}/api/suggest?${sp.toString()}`, { signal });
  if (!res.ok) {
    throw new Error(`Failed to fetch suggestions (${res.status})`);
  }
  const json = (await res.json()) as { data: ApiSuggestItem[] };
  return json.data;
}
