import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import type { UserRole } from "../domain/user";
import { createUserClient } from "../lib/supabase";

function readRoleFromMetadata(
  metadata: Record<string, unknown> | null | undefined
): UserRole {
  return metadata?.role === "EMPLOYER" ? "EMPLOYER" : "JOB_SEEKER";
}

function readFullName(
  metadata: Record<string, unknown> | null | undefined
): string | undefined {
  return typeof metadata?.full_name === "string"
    ? metadata.full_name
    : undefined;
}

/**
 * Verifikasi Bearer token Supabase, lalu lampirkan user + role ke request.
 */
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const header = req.header("authorization");

  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "Token akses tidak ditemukan.",
      },
    });
    return;
  }

  const accessToken = header.slice("Bearer ".length).trim();
  if (!accessToken) {
    res.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "Token akses tidak valid.",
      },
    });
    return;
  }

  try {
    const supabase = createUserClient(accessToken);
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user) {
      res.status(401).json({
        error: {
          code: "UNAUTHORIZED",
          message: "Sesi tidak valid atau sudah kedaluwarsa.",
        },
      });
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("email, role")
      .eq("id", user.id)
      .maybeSingle<{ email: string | null; role: UserRole | null }>();

    const email = user.email ?? profile?.email ?? "";
    const role =
      profile?.role === "EMPLOYER"
        ? "EMPLOYER"
        : profile?.role === "JOB_SEEKER"
          ? "JOB_SEEKER"
          : readRoleFromMetadata(user.user_metadata);

    req.accessToken = accessToken;
    req.user = {
      id: user.id,
      email,
      role,
      fullName: readFullName(user.user_metadata),
      isAdmin: env.adminEmails.includes(email.toLowerCase()),
    };

    next();
  } catch (error) {
    next(error);
  }
}

/**
 * Batasi endpoint ke admin (allowlist email di env ADMIN_EMAILS).
 * Wajib dipakai setelah `requireAuth`.
 */
export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (!req.user) {
    res.status(401).json({
      error: {
        code: "UNAUTHORIZED",
        message: "Autentikasi diperlukan.",
      },
    });
    return;
  }

  if (!req.user.isAdmin) {
    res.status(403).json({
      error: {
        code: "FORBIDDEN",
        message: "Hanya admin yang dapat mengakses resource ini.",
      },
    });
    return;
  }

  next();
}

/**
 * Batasi endpoint ke role tertentu. Wajib dipakai setelah `requireAuth`.
 */
export function requireRole(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: "UNAUTHORIZED",
          message: "Autentikasi diperlukan.",
        },
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        error: {
          code: "FORBIDDEN",
          message: "Kamu tidak memiliki akses ke resource ini.",
        },
      });
      return;
    }

    next();
  };
}
