import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthForm } from "@/app/auth/auth-form";
import { getCurrentUser } from "@/lib/auth";

type AuthPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function AuthPage({ searchParams }: AuthPageProps) {
  return (
    <main className="account-page">
      <header className="account-header">
        <Link className="brand" href="/" aria-label="RuangRasa, beranda">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>
            Ruang<span className="brand-accent">Rasa</span>
          </span>
        </Link>
        <Link className="account-header-link" href="/profil">
          Profil
        </Link>
      </header>
      <div className="account-shell">
        <Suspense fallback={<div className="account-card">Memuat...</div>}>
          <AuthContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function AuthContent({ searchParams }: AuthPageProps) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/profil");
  }

  const query = await searchParams;
  const mode = query.mode === "signup" ? "signup" : "login";
  const nextPath = typeof query.next === "string" ? query.next : "/profil";

  return (
    <AuthForm mode={mode} nextPath={nextPath} />
  );
}
