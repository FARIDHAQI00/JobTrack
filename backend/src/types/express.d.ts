import type { AuthUser } from "../domain/user";

declare global {
  namespace Express {
    interface Request {
      accessToken?: string;
      requestId?: string;
      user?: AuthUser;
    }
  }
}

export {};
