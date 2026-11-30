export type UserRole = "JOB_SEEKER" | "EMPLOYER";

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  fullName?: string;
  isAdmin: boolean;
}
