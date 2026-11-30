const path = require("node:path");
require("dotenv").config({
  path: path.join(__dirname, "..", ".env"),
  quiet: true,
});

const { createClient } = require("@supabase/supabase-js");

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key || key.startsWith("<ISI_")) {
  console.error(
    "[check] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY belum diisi di backend/.env"
  );
  console.error(
    "[check] Secret key baru ada di Supabase → Project Settings → API Keys → Secret keys (sb_secret_...)."
  );
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

(async () => {
  const logs = await supabase
    .from("app_logs")
    .select("*", { count: "exact", head: true });

  if (logs.error) {
    console.error("[check] Gagal akses app_logs:", logs.error.message);
    console.error(
      "[check] Jika error menyebut JWT/API key, coba legacy service_role dari 'View legacy API keys'."
    );
    process.exit(1);
  }

  const profiles = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true });

  if (profiles.error) {
    console.error("[check] Gagal akses profiles:", profiles.error.message);
    process.exit(1);
  }

  console.log("[check] Secret key valid.");
  console.log("[check] app_logs rows:", logs.count ?? 0);
  console.log("[check] profiles rows:", profiles.count ?? 0);
})();
