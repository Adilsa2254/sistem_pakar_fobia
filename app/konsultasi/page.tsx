"use client";

import Link from "next/link";
import { useState } from "react";

type HypothesisCode = "F01" | "F02" | "F03";

type Symptom = {
  code: string;
  prompt: string;
  weights: Partial<Record<HypothesisCode, number>>;
};

const symptoms: Symptom[] = [
  {
    code: "G01",
    prompt:
      "Merasakan ketakutan yang kuat dan langsung muncul saat melihat atau menghadapi objek atau situasi tertentu (hewan, ketinggian, darah, ataupun suntikan).",
    weights: { F01: 0.8 },
  },
  {
    code: "G02",
    prompt: "Rasa takut hampir selalu muncul setiap kali bertemu objek atau situasi yang sama.",
    weights: { F01: 0.8 },
  },
  {
    code: "G03",
    prompt: "Rasa takut jauh lebih besar daripada bahaya sebenarnya dan disadari tidak masuk akal.",
    weights: { F01: 0.8 },
  },
  {
    code: "G04",
    prompt: "Menghindari objek atau situasi yang ditakuti, atau menghadapinya dengan ketakutan yang hebat.",
    weights: { F01: 0.6 },
  },
  {
    code: "G05",
    prompt:
      "Merasa cemas atau takut pada situasi sosial yang memungkinkan diamati atau dinilai orang lain (berbicara di depan umum, bertemu orang baru, makan di depan orang lain).",
    weights: { F02: 0.8 },
  },
  {
    code: "G06",
    prompt: "Takut dipermalukan, ditolak, atau dinilai negatif oleh orang lain.",
    weights: { F02: 0.8 },
  },
  {
    code: "G07",
    prompt: "Takut menunjukkan tanda kecemasan (wajah memerah, gemetar, suara bergetar) yang dapat dinilai buruk oleh orang lain.",
    weights: { F02: 0.6 },
  },
  {
    code: "G08",
    prompt: "Menghindari situasi sosial, atau menjalaninya dengan kecemasan yang hebat.",
    weights: { F02: 0.6 },
  },
  {
    code: "G09",
    prompt:
      "Merasa takut berada di tempat atau situasi yang sulit ditinggalkan (transportasi umum, ruang terbuka, tempat tertutup, antrean, atau keramaian).",
    weights: { F03: 0.8 },
  },
  {
    code: "G10",
    prompt: "Merasa takut berada di luar rumah sendirian.",
    weights: { F03: 0.8 },
  },
  {
    code: "G11",
    prompt: "Khawatir tidak dapat melarikan diri atau tidak mendapat bantuan jika mengalami panik atau gejala yang membuat tidak berdaya.",
    weights: { F03: 0.6 },
  },
  {
    code: "G12",
    prompt: "Menghindari tempat atau situasi tersebut, atau memerlukan pendamping untuk menghadapinya.",
    weights: { F03: 0.6 },
  },
  {
    code: "G13",
    prompt: "Merasakan jantung berdebar, berkeringat, atau gemetar saat terpicu.",
    weights: { F01: 0.4, F02: 0.4, F03: 0.4 },
  },
  {
    code: "G14",
    prompt: "Merasa cemas hingga panik saat pemicu hadir, dan kecemasan mereda apabila pemicu dihindari.",
    weights: { F01: 0.4, F02: 0.4, F03: 0.4 },
  },
  {
    code: "G15",
    prompt: "Ketakutan terus-menerus dan mengganggu aktivitas sehari-hari (sekolah, pekerjaan, atau hubungan sosial).",
    weights: { F01: 0.2, F02: 0.2, F03: 0.4 },
  },
];

const answerOptions = [
  { label: "Tidak tahu", value: 0 },
  { label: "Tidak yakin", value: 0.2 },
  { label: "Sedikit yakin", value: 0.4 },
  { label: "Cukup yakin", value: 0.6 },
  { label: "Yakin", value: 0.8 },
  { label: "Sangat yakin", value: 1 },
];

const hypotheses: { code: HypothesisCode; name: string }[] = [
  { code: "F01", name: "Fobia spesifik" },
  { code: "F02", name: "Fobia sosial" },
  { code: "F03", name: "Agorafobia" },
];

function calculateResults(answers: (number | null)[]) {
  return hypotheses
    .map((hypothesis) => {
      const combined = symptoms.reduce((current, symptom, index) => {
        const expertWeight = symptom.weights[hypothesis.code];
        const userWeight = answers[index];

        if (expertWeight === undefined || userWeight === null || userWeight === undefined) {
          return current;
        }

        const symptomCertainty = expertWeight * userWeight;
        return current + symptomCertainty * (1 - current);
      }, 0);

      return { ...hypothesis, percentage: combined * 100 };
    })
    .sort((a, b) => b.percentage - a.percentage);
}

function formatPercentage(value: number) {
  return `${value.toLocaleString("id-ID", { maximumFractionDigits: 2 })}%`;
}

export default function ConsultationPage() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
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
    setStarted(false);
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
                Jawabanmu hanya digunakan selama sesi ini dan tidak disimpan.
              </p>
            </div>
            <button
              className="button button-primary consult-action"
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
                disabled={selectedAnswer === null}
                onClick={() => setCurrentQuestion((question) => question + 1)}
                type="button"
              >
                {currentQuestion === symptoms.length - 1
                  ? "Lihat hasil"
                  : "Pertanyaan berikutnya"}
                <span aria-hidden="true">→</span>
              </button>
            </div>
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
