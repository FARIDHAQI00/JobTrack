/** Transport shared by server and browser clients. */
export class ApiError extends Error {
  constructor(public readonly status: number, public readonly code: string, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export interface ApiResponse<T> {
  data: T;
  meta?: { page: number; limit: number; total: number; totalPages: number };
}

export async function apiFetch<T>(path: string, init: RequestInit = {}, token?: string): Promise<ApiResponse<T>> {
  const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${base.replace(/\/$/, "")}${path}`, {
    ...init, headers, cache: "no-store", signal: init.signal ?? AbortSignal.timeout(15000),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, payload?.error?.code ?? "HTTP_ERROR", payload?.error?.message ?? `Permintaan gagal (${response.status}).`);
  }
  if (!payload || typeof payload !== "object" || !("data" in payload)) throw new ApiError(502, "INVALID_RESPONSE", "Respons API tidak valid.");
  return payload;
}

export function jsonRequest(method: string, body?: unknown): RequestInit {
  return { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) };
}
