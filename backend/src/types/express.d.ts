import type { AuthUser } from "../domain/user";
import type { Services } from "../repositories";

declare global {
  namespace Express {
    interface Request {
      accessToken?: string;
      requestId?: string;
      services?: Services;
      user?: AuthUser;
    }
  }
}

export {};
