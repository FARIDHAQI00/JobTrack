import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const masterPath = path.join(root, ".env.local");

if (!fs.existsSync(masterPath)) {
  console.log(
    "[env] Root .env.local tidak ditemukan. File env aplikasi tidak diubah."
  );
  process.exit(0);
}

const lines = fs.readFileSync(masterPath, "utf8").split(/\r?\n/);
const values = new Map();

for (const line of lines) {
  const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
  if (match) {
    values.set(match[1], match[2].trim());
  }
}

function get(key, fallback) {
  const value = values.get(key);
  return value && value.length > 0 ? value : fallback;
}

function status(key) {
  const value = values.get(key) ?? "";
  return value.length === 0 || value.startsWith("<ISI_")
    ? "KOSONG / PERLU DIISI"
    : "TERISI";
}

const FE_KEYS = [
  "NEXT_PUBLIC_API_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "NEXT_PUBLIC_SITE_URL",
];

const BE_KEYS = [
  "NODE_ENV",
  "PORT",
  "CORS_ORIGIN",
  "SUPABASE_URL",
  "SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "ADMIN_EMAILS",
  "LOG_LEVEL",
  "SUPABASE_DB_URL",
];

const frontendContent = `# AUTO-GENERATED dari root .env.local — jangan edit file ini langsung.
# Edit root .env.local lalu jalankan: node scripts/sync-env.mjs

# ===== FRONTEND (FE) =====
${FE_KEYS.map((key) => `${key}=${get(key, "")}`).join("\n")}
`;

const backendContent = `# AUTO-GENERATED dari root .env.local — jangan edit file ini langsung.
# Edit root .env.local lalu jalankan: node scripts/sync-env.mjs

# ===== BACKEND (BE) =====
${BE_KEYS.map((key) => `${key}=${get(key, "")}`).join("\n")}
`;

fs.writeFileSync(path.join(root, "frontend", ".env.local"), frontendContent, {
  encoding: "utf8",
});
fs.writeFileSync(path.join(root, "backend", ".env"), backendContent, {
  encoding: "utf8",
});

console.log("[env] frontend/.env.local dan backend/.env sudah disinkronkan.");
console.log("[env] Status:");
for (const key of [...FE_KEYS, ...BE_KEYS]) {
  console.log(`  ${key}: ${status(key)}`);
}
