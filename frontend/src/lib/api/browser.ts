import { createClient } from "@/lib/supabase/client";
import { ApiError, apiFetch } from "./client";

export async function browserApiFetch<T>(path: string, init: RequestInit = {}) {
  const supabase = createClient();
  const { data } = await supabase.auth.getSession();
  try {
    return await apiFetch<T>(path, init, data.session?.access_token);
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
    const refreshed = await supabase.auth.refreshSession();
    if (refreshed.data.session) {
      try { return await apiFetch<T>(path, init, refreshed.data.session.access_token); }
      catch (retryError) { if (!(retryError instanceof ApiError) || retryError.status !== 401) throw retryError; }
    }
    await supabase.auth.signOut();
    if (typeof window !== "undefined") {
      // Full reload clears any cached authenticated route after sign-out.
      const login = new URL("/login", window.location.origin);
      login.searchParams.set("next", window.location.pathname + window.location.search);
      window.location.assign(login.href);
    }
    throw error;
  }
}
