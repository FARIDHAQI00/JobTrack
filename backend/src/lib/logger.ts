import { env } from "../config/env";
import { createAdminClient } from "./supabase";

export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

export interface LogFields {
  requestId?: string;
  userId?: string;
  role?: string;
  method?: string;
  path?: string;
  statusCode?: number;
  durationMs?: number;
  metadata?: unknown;
  error?: unknown;
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  event: string;
  message: string | null;
  requestId: string | null;
  userId: string | null;
  role: string | null;
  method: string | null;
  path: string | null;
  statusCode: number | null;
  durationMs: number | null;
  errorName: string | null;
  stack: string | null;
  metadata: unknown;
}

const LEVEL_WEIGHT: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  fatal: 50,
};

const SENSITIVE_KEY =
  /password|token|authorization|api[-_]?key|service[-_]?role|secret|signed[-_]?url/i;

/**
 * Menyamarkan nilai sensitif sebelum log ditulis ke stdout/Supabase.
 * Diekspor agar bisa diuji unit.
 */
export function redactForLog(value: unknown, depth = 0): unknown {
  if (depth > 5) {
    return "[MAX_DEPTH]";
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactForLog(item, depth + 1));
  }

  if (value && typeof value === "object") {
    const output: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(value)) {
      output[key] = SENSITIVE_KEY.test(key)
        ? "[REDACTED]"
        : redactForLog(child, depth + 1);
    }
    return output;
  }

  if (typeof value === "string") {
    if (/^Bearer\s+/i.test(value)) {
      return "[REDACTED]";
    }
    if (value.startsWith("eyJ") && value.split(".").length === 3) {
      return "[REDACTED_JWT]";
    }
  }

  return value;
}

function serializeError(error: unknown): {
  name: string;
  message: string;
  stack: string | null;
} {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack ?? null,
    };
  }
  return {
    name: "UnknownError",
    message: String(error),
    stack: null,
  };
}

async function persist(entry: LogEntry): Promise<void> {
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    return;
  }

  try {
    const supabase = createAdminClient();
    await supabase.from("app_logs").insert({
      level: entry.level,
      event: entry.event,
      message: entry.message,
      request_id: entry.requestId,
      user_id: entry.userId,
      role: entry.role,
      method: entry.method,
      path: entry.path,
      status_code: entry.statusCode,
      duration_ms: entry.durationMs,
      error_name: entry.errorName,
      stack: entry.stack,
      metadata: entry.metadata ?? {},
    });
  } catch {
    // Stdout sudah menjadi fallback; jangan ganggu request.
  }
}

function write(
  level: LogLevel,
  event: string,
  message?: string,
  fields: LogFields = {}
): void {
  if (LEVEL_WEIGHT[level] < LEVEL_WEIGHT[env.LOG_LEVEL]) {
    return;
  }

  const error = fields.error ? serializeError(fields.error) : null;
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    event,
    message: message ?? null,
    requestId: fields.requestId ?? null,
    userId: fields.userId ?? null,
    role: fields.role ?? null,
    method: fields.method ?? null,
    path: fields.path ?? null,
    statusCode: fields.statusCode ?? null,
    durationMs: fields.durationMs ?? null,
    errorName: error?.name ?? null,
    stack: error?.stack ?? null,
    metadata: redactForLog(fields.metadata ?? {}),
  };

  const line = JSON.stringify(entry);
  if (level === "error" || level === "fatal") {
    console.error(line);
  } else {
    console.log(line);
  }

  void persist(entry);
}

export const logger = {
  debug: (event: string, message?: string, fields?: LogFields) =>
    write("debug", event, message, fields),
  info: (event: string, message?: string, fields?: LogFields) =>
    write("info", event, message, fields),
  warn: (event: string, message?: string, fields?: LogFields) =>
    write("warn", event, message, fields),
  error: (event: string, message?: string, fields?: LogFields) =>
    write("error", event, message, fields),
  fatal: (event: string, message?: string, fields?: LogFields) =>
    write("fatal", event, message, fields),
};
