"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { saveConsultation } from "@/app/konsultasi/actions";
import {
  answerOptions,
  calculateResults,
  getRiskLevel,
  symptoms,
} from "@/lib/consultation";
import { ConsultationCalculation } from "@/components/consultation-calculation";

function formatPercentage(value: number) {
  return `${value.toLocaleString("id-ID", { maximumFractionDigits: 2 })}%`;
}

export default function ConsultationPage() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [consentGiven, setConsentGiven] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(symptoms.length).fill(null),
  );

  const isComplete = currentQuestion === symptoms.length;
  const symptom = symptoms[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const results = calculateResults(answers);
  const hasEvidence = results[0]?.percentage > 0;

  function chooseAnswer(value: number) {
    setAnswers((current) =>
      current.map((answer, index) =>
        index === currentQuestion ? value : answer,
      ),
    );
  }

  function restartConsultation() {
    setAnswers(Array(symptoms.length).fill(null));
    setCurrentQuestion(0);
    setConsentGiven(false);
    setSaveError(null);
    setStarted(false);
  }

  function advanceQuestion() {
    if (currentQuestion < symptoms.length - 1) {
      setCurrentQuestion((question) => question + 1);
      return;
    }

    if (answers.some((answer) => answer === null)) {
      return;
    }

    const completedAnswers = answers.filter(
      (answer): answer is number => answer !== null,
    );
    setSaveError(null);
    startTransition(async () => {
      try {
        await saveConsultation(completedAnswers);
        setCurrentQuestion(symptoms.length);
      } catch {
        setSaveError(
          "Hasil belum tersimpan. Periksa koneksi lalu coba lihat hasil lagi.",
        );
      }
    });
  }

  return (
    <main className="consultation-page">
      <header className="consult-header">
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
        <Link className="consult-home-link" href="/">
          Kembali ke beranda
        </Link>
      </header>

      <div className="consult-shell">
        {!started ? (
          <section className="consult-card consult-welcome">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              KONSULTASI MANDIRI
            </p>
            <h1>Mulai dengan apa yang kamu rasakan.</h1>
            <p className="consult-lead">
              Jawab 15 pertanyaan gejala satu per satu. Pilih seberapa yakin
              setiap gejala kamu alami; sistem akan mengolahnya dengan metode
              Certainty Factor.
            </p>
            <div className="consult-info">
              <strong>Sebelum memulai</strong>
              <p>
                Sesi ini adalah skrining awal berbasis sistem pakar, bukan
                konsultasi langsung dengan tenaga profesional atau diagnosis.
                Jawaban dan hasil disimpan di profil agar perhitungan dapat
                ditinjau kembali. Dashboard admin hanya menampilkan ringkasan
                hasil.
              </p>
            </div>
            <label className="consult-consent">
              <input
                checked={consentGiven}
                onChange={(event) => setConsentGiven(event.target.checked)}
                type="checkbox"
              />
              <span>
                Saya memahami jawaban dan hasil konsultasi akan disimpan di
                profil saya.
              </span>
            </label>
            <button
              className="button button-primary consult-action"
              disabled={!consentGiven}
              onClick={() => setStarted(true)}
              type="button"
            >
              Mulai konsultasi
              <span aria-hidden="true">→</span>
            </button>
          </section>
        ) : isComplete ? (
          <section className="consult-card consult-results" aria-labelledby="result-title">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              RINGKASAN SESI
            </p>
            <h1 id="result-title">Hasil identifikasi awal</h1>
            {hasEvidence ? (
              <p className="consult-lead">
                Kategori dengan nilai CF gabungan tertinggi pada jawabanmu
                adalah <strong>{results[0].name}</strong> ({results[0].code})
                dengan nilai {formatPercentage(results[0].percentage)}.
              </p>
            ) : (
              <p className="consult-lead">
                Belum ada gejala yang kamu yakini pada sesi ini, sehingga sistem
                belum memperoleh dukungan untuk salah satu kategori.
              </p>
            )}

            <div className="result-list" aria-label="Nilai CF setiap kategori">
              {results.map((result, index) => (
                <article
                  className={`result-item${index === 0 && hasEvidence ? " result-item-leading" : ""}`}
                  key={result.code}
                >
                  <div className="result-item-heading">
                    <div>
                      <span className="result-code">{result.code}</span>
                      <h2>{result.name}</h2>
                      <p className="result-risk">
                        {getRiskLevel(result.percentage)}
                      </p>
                    </div>
                    <strong>{formatPercentage(result.percentage)}</strong>
                  </div>
                  <div
                    className="result-track"
                    role="progressbar"
                    aria-label={`Nilai CF ${result.name}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.min(result.percentage, 100)}
                  >
                    <span style={{ width: `${Math.min(result.percentage, 100)}%` }} />
                  </div>
                  <ConsultationCalculation result={result} />
                </article>
              ))}
            </div>

            <div className="consult-info consult-result-note">
              <strong>Catatan penting</strong>
              <p>
                Persentase adalah nilai CF sistem, bukan probabilitas klinis
                atau diagnosis. Bobot pakar dalam dokumen tugas masih berupa
                rancangan awal dan perlu divalidasi oleh pakar. Untuk penilaian
                atau bantuan, konsultasikan dengan psikolog atau tenaga
                kesehatan mental.
              </p>
            </div>
            <p className="consult-saved-note">
              Hasil ini sudah tersimpan di riwayat konsultasi profilmu.
            </p>

            <div className="consult-actions">
              <button
                className="button button-outline consult-restart"
                onClick={restartConsultation}
                type="button"
              >
                Ulangi konsultasi
              </button>
              <Link className="button button-primary" href="/">
                Kembali ke beranda
              </Link>
            </div>
          </section>
        ) : (
          <section className="consult-card consult-question" aria-labelledby="question-title">
            <div className="consult-progress-heading">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                KONSULTASI AWAL
              </p>
              <span className="consult-step-count" aria-live="polite">
                {currentQuestion + 1} dari {symptoms.length}
              </span>
            </div>
            <div
              className="consult-progress-track"
              role="progressbar"
              aria-label="Kemajuan konsultasi"
              aria-valuemin={0}
              aria-valuemax={symptoms.length}
              aria-valuenow={currentQuestion + 1}
            >
              <span
                style={{
                  width: `${((currentQuestion + 1) / symptoms.length) * 100}%`,
                }}
              />
            </div>

            <div className="question-copy">
              <span className="question-code">{symptom.code}</span>
              <h1 id="question-title">{symptom.prompt}</h1>
              <p>Seberapa yakin kamu mengalami gejala ini?</p>
            </div>

            <fieldset className="answer-list">
              <legend className="visually-hidden">Pilih tingkat keyakinan</legend>
              {answerOptions.map((option) => (
                <label
                  className={`answer-option${selectedAnswer === option.value ? " answer-option-selected" : ""}`}
                  key={option.value}
                >
                  <input
                    checked={selectedAnswer === option.value}
                    name={`answer-${symptom.code}`}
                    onChange={() => chooseAnswer(option.value)}
                    type="radio"
                    value={option.value}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </fieldset>

            <div className="consult-actions">
              <button
                className="button button-outline consult-restart"
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion((question) => question - 1)}
                type="button"
              >
                Sebelumnya
              </button>
              <button
                className="button button-primary"
                disabled={selectedAnswer === null || isPending}
                onClick={advanceQuestion}
                type="button"
              >
                {isPending
                  ? "Menyimpan hasil..."
                  : currentQuestion === symptoms.length - 1
                    ? "Lihat hasil"
                    : "Pertanyaan berikutnya"}
                <span aria-hidden="true">→</span>
              </button>
            </div>
            {saveError && (
              <p aria-live="polite" className="account-error" role="alert">
                {saveError}
              </p>
            )}
          </section>
        )}

        <p className="consult-footer-note">
          RuangRasa menyajikan informasi awal dan tidak menggantikan penilaian
          profesional.
        </p>
      </div>
    </main>
  );
}
