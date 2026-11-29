export type ErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR"
  | "SERVICE_UNAVAILABLE";

export class AppError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly statusCode = 400,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "AppError";
  }

  static badRequest(message: string, details?: unknown): AppError {
    return new AppError("VALIDATION_ERROR", message, 400, details);
  }

  static unauthorized(message = "Autentikasi diperlukan."): AppError {
    return new AppError("UNAUTHORIZED", message, 401);
  }

  static forbidden(message = "Kamu tidak memiliki akses."): AppError {
    return new AppError("FORBIDDEN", message, 403);
  }

  static notFound(message = "Resource tidak ditemukan."): AppError {
    return new AppError("NOT_FOUND", message, 404);
  }

  static conflict(message: string): AppError {
    return new AppError("CONFLICT", message, 409);
  }

  static internal(message = "Terjadi kesalahan pada server."): AppError {
    return new AppError("INTERNAL_ERROR", message, 500);
  }
}
