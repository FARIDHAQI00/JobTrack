import { createClient } from "@/lib/supabase/server";
import { ApiError, apiFetch, type ApiResponse } from "./client";

export async function serverApiFetch<T>(path: string, init: RequestInit = {}, authenticated = true): Promise<ApiResponse<T>> {
  if (!authenticated) return apiFetch<T>(path, init);
  const supabase = await createClient();
  const { data } = await supabase.auth.getSession();
  try {
    return await apiFetch<T>(path, init, data.session?.access_token);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
    const refreshed = await supabase.auth.refreshSession();
    if (!refreshed.data.session) throw error;
    return apiFetch<T>(path, init, refreshed.data.session.access_token);
  }
}
