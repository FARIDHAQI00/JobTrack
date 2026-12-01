"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { USER_ROLE_LABELS, USER_ROLES, parseUserRole } from "@/domain/user";
import { registerAction, type RegisterActionState } from "../actions";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { apiFetch } from "@/lib/api/client";
import { dashboardPathForRole } from "@/lib/auth/access";
import type { SessionUser } from "@/lib/auth/types";
import { useRouter } from "next/navigation";

const INITIAL_STATE: RegisterActionState = {};

/**
 * Form register: data akun, pilihan peran, dan konfirmasi password.
 */
export function RegisterForm() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(
    async (previous: RegisterActionState, form: FormData) => {
      if (!isSupabaseConfigured()) return registerAction(previous, form);
      const fullName = String(form.get("fullName") ?? "").trim();
      const email = String(form.get("email") ?? "").trim().toLowerCase();
      const password = String(form.get("password") ?? "");
      const role = parseUserRole(form.get("role"));
      if (!fullName || !role || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Data registrasi tidak lengkap." };
      if (password.length < 8 || password !== String(form.get("confirmPassword") ?? "")) return { error: "Password minimal 8 karakter dan konfirmasi harus sesuai." };
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { role, full_name: fullName } } });
      if (error) return { error: "Registrasi gagal. Coba lagi." };
      if (data.user && (data.user.identities?.length ?? 0) === 0) return { error: "Email sudah terdaftar." };
      if (!data.session) return { info: "Akun dibuat. Periksa email untuk konfirmasi sebelum masuk." };
      try {
        const { data: me } = await apiFetch<{ user: SessionUser }>("/auth/me", {}, data.session.access_token);
        router.push(dashboardPathForRole(me.user.role)); router.refresh(); return {};
      } catch { await supabase.auth.signOut(); return { error: "Akun dibuat, tetapi sesi gagal diverifikasi. Silakan masuk." }; }
    },
    INITIAL_STATE
  );

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="register-name">Nama lengkap / Nama perusahaan</Label>
        <Input
          id="register-name"
          name="fullName"
          required
          autoComplete="name"
          placeholder="Contoh: Rani Puspita"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="register-email">Email</Label>
        <Input
          id="register-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nama@email.com"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="register-password">Password</Label>
        <Input
          id="register-password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="Minimal 8 karakter"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="register-confirm">Konfirmasi password</Label>
        <Input
          id="register-confirm"
          name="confirmPassword"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Ulangi password"
        />
      </div>
      <fieldset className="grid gap-2">
        <legend className="text-sm font-medium">Daftar sebagai</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {USER_ROLES.map((role, index) => (
            <label
              key={role}
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-border/80 bg-card/80 px-3.5 py-3 text-sm transition-[background-color,border-color,box-shadow] duration-200 hover:border-primary/25 has-[:checked]:border-primary/50 has-[:checked]:bg-secondary/75 has-[:checked]:shadow-[var(--elevation-subtle)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/45"
            >
              <input
                type="radio"
                name="role"
                value={role}
                defaultChecked={index === 0}
                className="size-4 accent-primary"
              />
              {USER_ROLE_LABELS[role]}
            </label>
          ))}
        </div>
      </fieldset>
      {state.error ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-destructive/15 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.error}
        </p>
      ) : null}
      {state.info ? (
        <p className="flex items-start gap-2 rounded-xl border border-info/15 bg-info-bg px-3.5 py-3 text-sm text-info">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.info}
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-11 w-full" disabled={pending}>
        {pending ? "Memproses..." : "Daftar"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary transition-colors hover:text-foreground hover:underline"
        >
          Masuk
        </Link>
      </p>
    </form>
  );
}
