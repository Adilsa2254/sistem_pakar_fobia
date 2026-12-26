"use client";

import Link from "next/link";
import { useActionState } from "react";
import { authenticate } from "@/app/auth/actions";

type AuthFormProps = {
  mode: "login" | "signup";
  nextPath: string;
};

const initialState = { error: undefined };

export function AuthForm({ mode, nextPath }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(authenticate, initialState);
  const isSignup = mode === "signup";
  const signupHref = `/auth?mode=signup&next=${encodeURIComponent(nextPath)}`;
  const loginHref = `/auth?mode=login&next=${encodeURIComponent(nextPath)}`;

  return (
    <section className="account-card">
      <p className="eyebrow">
        <span className="eyebrow-dot" />
        RUANG AMAN UNTUK MEMAHAMI DIRI
      </p>
      <h1>{isSignup ? "Buat akun RuangRasa." : "Selamat datang kembali."}</h1>
      <p className="account-lead">
        {isSignup
          ? "Daftar untuk melanjutkan ke konsultasi mandiri."
          : "Masuk untuk melanjutkan konsultasi mandiri."}
      </p>

      <div className="account-tabs" aria-label="Pilihan akun">
        <Link
          aria-current={isSignup ? undefined : "page"}
          className={!isSignup ? "account-tab account-tab-active" : "account-tab"}
          href={loginHref}
        >
          Login
        </Link>
        <Link
          aria-current={isSignup ? "page" : undefined}
          className={isSignup ? "account-tab account-tab-active" : "account-tab"}
          href={signupHref}
        >
          Sign up
        </Link>
      </div>

      <form action={formAction} className="account-form">
        <input name="mode" type="hidden" value={mode} />
        <input name="next" type="hidden" value={nextPath} />
        <label className="account-field">
          <span>Nama pengguna</span>
          <input
            autoComplete="username"
            maxLength={30}
            minLength={3}
            name="username"
            pattern="[A-Za-z0-9_]{3,30}"
            required
            type="text"
          />
          {isSignup && (
            <small>Gunakan 3-30 karakter: huruf, angka, atau garis bawah.</small>
          )}
        </label>
        <label className="account-field">
          <span>Kata sandi</span>
          <input
            autoComplete={isSignup ? "new-password" : "current-password"}
            maxLength={72}
            minLength={8}
            name="password"
            required
            type="password"
          />
          {isSignup && <small>Minimal 8 karakter.</small>}
        </label>
        {isSignup && (
          <label className="account-field">
            <span>Konfirmasi kata sandi</span>
            <input
              autoComplete="new-password"
              maxLength={72}
              minLength={8}
              name="confirmPassword"
              required
              type="password"
            />
          </label>
        )}

        {state.error && (
          <p aria-live="polite" className="account-error" role="alert">
            {state.error}
          </p>
        )}

        <button className="button button-primary account-submit" disabled={pending}>
          {pending
            ? "Memproses..."
            : isSignup
              ? "Buat akun"
              : "Login"}
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="account-switch">
        {isSignup ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <Link href={isSignup ? loginHref : signupHref}>
          {isSignup ? "Login" : "Daftar"}
        </Link>
      </p>
      <Link className="account-back-link" href="/">
        Kembali ke beranda
      </Link>
    </section>
  );
}
