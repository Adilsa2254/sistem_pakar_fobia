import { Suspense } from "react";
import Link from "next/link";
import { logout } from "@/app/auth/actions";
import { getCurrentUser } from "@/lib/auth";
import { getConsultationHistory } from "@/lib/consultation-history";
import { getRiskLevel } from "@/lib/consultation";
import { ConsultationCalculation } from "@/components/consultation-calculation";

export default function ProfilePage() {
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
        <Link className="account-header-link" href="/">
          Kembali ke beranda
        </Link>
      </header>
      <div className="account-shell profile-shell">
        <Suspense fallback={<div className="account-card">Memuat profil...</div>}>
          <ProfileContent />
        </Suspense>
      </div>
    </main>
  );
}

async function ProfileContent() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <section className="account-card profile-guest-card">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          PROFIL PENGGUNA
        </p>
        <h1>Kamu sedang berkunjung sebagai guest.</h1>
        <p className="account-lead">
          Login atau buat akun untuk menggunakan fitur konsultasi dan melihat
          riwayatmu.
        </p>
        <div className="profile-actions">
          <Link className="button button-primary" href="/auth?mode=login">
            Login
          </Link>
          <Link className="button button-outline" href="/auth?mode=signup">
            Sign up
          </Link>
        </div>
      </section>
    );
  }

  const history = await getConsultationHistory(user.id);

  return (
    <div className="profile-dashboard">
      <section className="account-card profile-card">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          PROFIL PENGGUNA
        </p>
        <div className="profile-identity">
          <span aria-hidden="true" className="profile-avatar">
            {user.username.slice(0, 1).toUpperCase()}
          </span>
          <div>
            <p className="profile-kicker">AKUN AKTIF</p>
            <h1>Halo, {user.username}.</h1>
          </div>
        </div>
        <p className="account-lead">
          Konsultasi dan hasil yang kamu simpan dapat dilihat kembali di sini.
        </p>
        <dl className="profile-details">
          <div>
            <dt>Nama pengguna</dt>
            <dd>{user.username}</dd>
          </div>
          <div>
            <dt>Bergabung</dt>
            <dd>
              {user.createdAt.toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Jakarta",
              })}
            </dd>
          </div>
        </dl>
        <div className="profile-actions">
          <Link className="button button-primary" href="/konsultasi">
            Mulai konsultasi <span aria-hidden="true">→</span>
          </Link>
          {user.role === "admin" && (
            <Link className="button button-outline" href="/admin">
              Dashboard admin
            </Link>
          )}
          <form action={logout}>
            <button className="button button-outline" type="submit">
              Logout
            </button>
          </form>
        </div>
      </section>

      <aside className="profile-stat-card">
        <p className="profile-kicker">RIWAYAT TERSIMPAN</p>
        <strong>{history.length}</strong>
        <p>konsultasi tersimpan</p>
        <span>Hanya kamu yang bisa melihat riwayat ini.</span>
      </aside>

      <section aria-labelledby="history-title" className="history-panel">
        <div className="history-heading">
          <div>
            <p className="profile-kicker">PERJALANANMU</p>
            <h2 id="history-title">Riwayat konsultasi</h2>
          </div>
          <span className="history-count">{history.length} sesi</span>
        </div>

        {history.length === 0 ? (
          <div className="history-empty">
            <span aria-hidden="true" className="history-empty-mark">
              +
            </span>
            <h3>Belum ada riwayat</h3>
            <p>Hasil konsultasi yang selesai akan muncul di sini.</p>
            <Link className="button button-primary" href="/konsultasi">
              Mulai konsultasi <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <div className="history-list">
            {history.map((session) => {
              const leadingResult = session.results[0];

              return (
                <article className="history-card" key={session.id}>
                  <div className="history-card-header">
                    <time dateTime={session.completedAt.toISOString()}>
                      {session.completedAt.toLocaleString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "Asia/Jakarta",
                      })}
                    </time>
                    <span className="history-badge">Skrining awal</span>
                  </div>
                  <div className="history-top-result">
                    <span>{leadingResult.code}</span>
                    <div>
                      <p>Nilai tertinggi</p>
                      <h3>{leadingResult.name}</h3>
                      <span className="history-risk">
                        {getRiskLevel(leadingResult.percentage)}
                      </span>
                    </div>
                    <strong>
                      {leadingResult.percentage.toLocaleString("id-ID", {
                        maximumFractionDigits: 2,
                      })}
                      %
                    </strong>
                  </div>
                  <div className="history-scores">
                    {session.results.map((result) => (
                      <div className="history-score" key={result.code}>
                        <div>
                          <span>{result.name}</span>
                          <strong>
                            {result.percentage.toLocaleString("id-ID", {
                              maximumFractionDigits: 2,
                            })}
                            %
                          </strong>
                        </div>
                        <div
                          aria-label={`Nilai CF ${result.name}`}
                          aria-valuemax={100}
                          aria-valuemin={0}
                          aria-valuenow={Math.min(result.percentage, 100)}
                          className="history-track"
                          role="progressbar"
                        >
                          <span
                            style={{
                              width: `${Math.min(result.percentage, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="history-calculations">
                    {session.results.map((result) => (
                      <ConsultationCalculation
                        key={result.code}
                        result={result}
                      />
                    ))}
                  </div>
                  <p className="history-disclaimer">
                    Hasil adalah skrining awal, bukan diagnosis. Jawaban dan
                    perhitungan ini hanya ditampilkan di profil akunmu.
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
