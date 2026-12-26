import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getAdminOverview } from "@/lib/admin";
import { getRiskLevel } from "@/lib/consultation";
import { DeleteHistoryButton } from "@/app/admin/delete-history-button";
import { ConsultationCalculation } from "@/components/consultation-calculation";

function formatAdminDate(date: Date) {
  return date.toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
}

export default function AdminPage() {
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
          Kembali ke profil
        </Link>
      </header>
      <div className="account-shell admin-shell">
        <Suspense
          fallback={<div className="account-card">Memuat dashboard admin...</div>}
        >
          <AdminDashboard />
        </Suspense>
      </div>
    </main>
  );
}

async function AdminDashboard() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth?mode=login&next=%2Fadmin");
  }

  if (user.role !== "admin") {
    redirect("/profil");
  }

  const overview = await getAdminOverview();

  return (
    <div className="admin-dashboard">
      <section className="admin-heading">
        <p className="eyebrow">
          <span className="eyebrow-dot dot-purple" />
          RUANG ADMIN
        </p>
        <h1>Ringkasan konsultasi pengguna.</h1>
        <p className="account-lead">
          Tinjau hasil dan rincian perhitungan CF dari setiap sesi konsultasi
          pengguna.
        </p>
      </section>

      <div className="admin-stats">
        <article className="admin-stat">
          <span>Total pengguna</span>
          <strong>{overview.userCount}</strong>
        </article>
        <article className="admin-stat admin-stat-accent">
          <span>Total konsultasi</span>
          <strong>{overview.consultationCount}</strong>
        </article>
      </div>

      <section aria-labelledby="admin-history-title" className="admin-history">
        <div className="history-heading">
          <div>
            <p className="profile-kicker">AKTIVITAS PENGGUNA</p>
            <h2 id="admin-history-title">Pengguna dan riwayat</h2>
          </div>
          <span className="history-count">
            {overview.consultationCount} sesi
          </span>
        </div>

      {overview.users.length === 0 ? (
        <div className="history-empty">
          <h3>Belum ada pengguna</h3>
          <p>Akun pengguna yang terdaftar akan muncul di sini.</p>
          </div>
        ) : (
        <div className="admin-user-list">
          {overview.users.map((account) => {
            const latestConsultation = account.history[0];

              return (
              <details className="admin-user-dropdown" key={account.id}>
                <summary className="admin-user-summary">
                  <div className="admin-user-identity">
                    <span className="profile-kicker">PENGGUNA</span>
                    <strong>{account.username}</strong>
                    </div>
                  <div className="admin-user-summary-meta">
                    <span>{account.history.length} sesi</span>
                    {latestConsultation ? (
                      <time
                        dateTime={latestConsultation.completedAt.toISOString()}
                      >
                        Terakhir:{" "}
                        {formatAdminDate(latestConsultation.completedAt)}
                      </time>
                    ) : (
                      <span>Belum ada riwayat</span>
                    )}
                    <span
                      aria-hidden="true"
                      className="admin-user-chevron"
                    >
                      ⌄
                    </span>
                    </div>
                </summary>
                <div className="admin-user-history">
                  {account.history.length === 0 ? (
                    <p className="admin-user-empty">
                      Pengguna ini belum menyelesaikan konsultasi.
                    </p>
                  ) : (
                    account.history.map((entry) => {
                      const leadingResult = entry.results[0];

                      return (
                        <article className="admin-history-card" key={entry.id}>
                          <div className="admin-history-meta">
                            <div>
                              <span className="profile-kicker">
                                HASIL SKRINING
                              </span>
                            </div>
                            <time dateTime={entry.completedAt.toISOString()}>
                              {formatAdminDate(entry.completedAt)}
                            </time>
                          </div>
                          <div className="admin-result-summary">
                            <div>
                              <span className="result-code">
                                {leadingResult.code}
                              </span>
                              <p>Nilai tertinggi</p>
                              <strong>{leadingResult.name}</strong>
                            </div>
                            <div className="admin-result-value">
                              <strong>
                                {leadingResult.percentage.toLocaleString(
                                  "id-ID",
                                  { maximumFractionDigits: 2 },
                                )}
                                %
                              </strong>
                              <span>
                                {getRiskLevel(leadingResult.percentage)}
                              </span>
                            </div>
                          </div>
                          <div className="admin-score-list">
                            {entry.results.map((result) => (
                              <div key={result.code}>
                                <span>{result.name}</span>
                                <strong>
                                  {result.percentage.toLocaleString("id-ID", {
                                    maximumFractionDigits: 2,
                                  })}
                                  %
                                </strong>
                              </div>
                            ))}
                          </div>
                          <div className="history-calculations">
                            {entry.results.map((result) => (
                              <ConsultationCalculation
                                key={result.code}
                                result={result}
                              />
                            ))}
                          </div>
                          <div className="admin-history-footer">
                            <p>Skrining awal, bukan diagnosis.</p>
                            <DeleteHistoryButton
                              id={entry.id}
                              username={account.username}
                            />
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              </details>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
