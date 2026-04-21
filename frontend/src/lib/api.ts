import type { DashboardSummary, OrderRead } from "@/types/generated";

const BASE_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`API error ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export function getSummary(): Promise<DashboardSummary> {
  return fetchJson("/api/dashboard/summary");
}

export function getOrders(limit = 10): Promise<OrderRead[]> {
  return fetchJson(`/api/orders/?limit=${limit}`);
}
