import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "../config/env";

function requireEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`${name} belum dikonfigurasi di environment backend.`);
  }
  return value;
}

/**
 * Client anon tanpa token user. Dipakai endpoint publik (jobs, company).
 * RLS tetap aktif; hanya data publik yang bisa dibaca.
 */
export function createAnonClient(): SupabaseClient {
  const url = requireEnv(env.SUPABASE_URL, "SUPABASE_URL");
  const anonKey = requireEnv(env.SUPABASE_ANON_KEY, "SUPABASE_ANON_KEY");

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Client dengan token user. RLS tetap aktif, jadi akses data mengikuti
 * policy Supabase untuk user tersebut.
 */
export function createUserClient(accessToken: string): SupabaseClient {
  const url = requireEnv(env.SUPABASE_URL, "SUPABASE_URL");
  const anonKey = requireEnv(env.SUPABASE_ANON_KEY, "SUPABASE_ANON_KEY");

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}

/**
 * Client service role. HANYA untuk operasi server yang sudah diotorisasi
 * (log, signed URL storage, admin). Jangan pernah dikirim ke frontend.
 */
export function createAdminClient(): SupabaseClient {
  const url = requireEnv(env.SUPABASE_URL, "SUPABASE_URL");
  const serviceRoleKey = requireEnv(
    env.SUPABASE_SERVICE_ROLE_KEY,
    "SUPABASE_SERVICE_ROLE_KEY"
  );

  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
