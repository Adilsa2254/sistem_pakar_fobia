import Link from "next/link";

const phobiaTypes = [
  {
    number: "01",
    code: "F01",
    title: "Fobia spesifik",
    name: "Fobia spesifik",
    color: "lavender",
    shape: "arch",
    description:
      "Ketakutan kuat terhadap objek atau situasi tertentu, seperti hewan, ketinggian, atau ruang tertutup.",
  },
  {
    number: "02",
    code: "F02",
    title: "Fobia sosial",
    name: "Fobia sosial",
    color: "mint",
    shape: "circle",
    description:
      "Ketakutan atau kecemasan dalam situasi sosial, terutama karena khawatir dinilai atau diperhatikan orang lain.",
  },
  {
    number: "03",
    code: "F03",
    title: "Agorafobia",
    name: "Agorafobia",
    color: "peach",
    shape: "half",
    description:
      "Ketakutan terhadap situasi yang terasa sulit untuk ditinggalkan atau dihindari, seperti keramaian atau transportasi umum.",
  },
];

const steps = [
  {
    number: "01",
    title: "Nilai gejala yang dirasakan",
    description:
      "Berikan tingkat keyakinan pada setiap gejala dengan skala 0,0 hingga 1,0.",
  },
  {
    number: "02",
    title: "Sistem menelusuri aturan",
    description:
      "Forward chaining mencocokkan 15 gejala dengan 21 aturan. CF gejala dihitung dari bobot pakar dikalikan keyakinan pengguna.",
  },
  {
    number: "03",
    title: "Pahami hasil identifikasi",
    description:
      "Nilai CF untuk setiap kategori digabungkan dan ditampilkan sebagai persentase informasi awal, bukan diagnosis.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="arrow-icon"
    >
      <path
        d="M4.5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={`sparkle ${className}`}
    >
      <path
        d="M20 0c2.7 10.5 7.5 15.3 20 20-12.5 4.7-17.3 9.5-20 20C17.3 29.5 12.5 24.7 0 20 12.5 15.3 17.3 10.5 20 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Navigasi utama">
          <a className="brand" href="#beranda" aria-label="RuangRasa, beranda">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>
              Ruang<span className="brand-accent">Rasa</span>
            </span>
          </a>

          <div className="nav-links">
            <a href="#tentang">Tentang</a>
            <a href="#jenis-fobia">Kenali fobia</a>
            <a href="#cara-kerja">Cara kerja</a>
          </div>

          <div className="nav-actions">
            <Link className="button button-small button-outline" href="/profil">
              Profil
            </Link>
            <Link className="button button-small button-outline" href="/konsultasi">
              Konsultasi
              <ArrowIcon />
            </Link>
          </div>
        </nav>
      </header>

      <section className="hero section-shell" id="beranda">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            RUANG AMAN UNTUK MEMAHAMI DIRI
          </div>
          <h1>
            Kenali rasa takutmu,
            <span className="headline-accent"> pelan-pelan.</span>
          </h1>
          <p className="hero-description">
            RuangRasa adalah sistem pakar untuk identifikasi awal fobia spesifik
            (F01), fobia sosial (F02), dan agorafobia (F03) menggunakan forward
            chaining dan Certainty Factor (CF).
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/konsultasi">
              Mulai konsultasi
              <ArrowIcon />
            </Link>
            <a className="text-link" href="#jenis-fobia">
              Jelajahi jenis fobia
            </a>
          </div>
          <div className="hero-note">
            <span className="note-icon" aria-hidden="true">i</span>
            Informasi edukatif, bukan pengganti diagnosis profesional.
          </div>
        </div>

        <div className="hero-art" aria-label="Ilustrasi abstrak tentang memahami diri">
          <div className="art-grid" aria-hidden="true" />
          <div className="art-orbit orbit-one" aria-hidden="true" />
          <div className="art-orbit orbit-two" aria-hidden="true" />
          <div className="art-shape shape-green" aria-hidden="true" />
          <div className="art-shape shape-purple" aria-hidden="true" />
          <div className="art-shape shape-orange" aria-hidden="true" />
          <div className="art-shape shape-yellow" aria-hidden="true" />
          <Sparkle className="sparkle-green" />
          <Sparkle className="sparkle-blue" />

          <div className="insight-card">
            <div className="card-topline">
              <span className="card-label">MULAI DARI SINI</span>
              <span className="card-status">
                <span /> ruang aman
              </span>
            </div>
            <div className="insight-graphic" aria-hidden="true">
              <div className="graphic-ring ring-back" />
              <div className="graphic-ring ring-front" />
              <div className="graphic-center">
                <svg viewBox="0 0 48 48" fill="none">
                  <path
                    d="M24 6v36M6 24h36M11.3 11.3l25.4 25.4m0-25.4L11.3 36.7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="24" cy="24" r="7" fill="currentColor" />
                </svg>
              </div>
              <span className="anchor-dot anchor-one" />
              <span className="anchor-dot anchor-two" />
              <span className="anchor-dot anchor-three" />
            </div>
            <div className="insight-footer">
              <span className="footer-icon" aria-hidden="true">✳</span>
              <div>
                <strong>Setiap cerita itu berbeda</strong>
                <span>Pahami tanpa menghakimi.</span>
              </div>
              <span className="footer-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          <div className="floating-pill pill-top">
            <span className="pill-dot dot-yellow" />
            Langkah kecil, berarti
          </div>
          <div className="floating-pill pill-side">
            <span className="pill-dot dot-blue" />
            Kenali dirimu
          </div>
          <span className="art-caption">RUANG UNTUK BERTUMBUH</span>
        </div>
        <div className="hero-bottom">
          <span>KENALI</span>
          <span className="bottom-line" />
          <span>PAHAMI</span>
          <span className="bottom-line" />
          <span>HADAPI BERSAMA</span>
          <span className="bottom-sparkle" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="intro-section" id="tentang">
        <div className="section-shell intro-grid">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> TENTANG RUANGRASA</p>
            <h2>
              Rasa takutmu nyata.
              <br />
              <span>Kamu tidak sendiri.</span>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              Sistem mengolah 15 gejala melalui 21 aturan. CF tiap gejala
              diperoleh dari bobot pakar dikalikan tingkat keyakinan pengguna,
              lalu bukti untuk setiap kategori digabungkan menjadi persentase.
              Hasilnya merupakan informasi awal, bukan diagnosis.
            </p>
            <a className="underlined-link" href="#cara-kerja">
              Kenali cara kerjanya <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="phobia-section section-shell" id="jenis-fobia">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot dot-orange" /> KENALI LEBIH DEKAT</p>
            <h2>Memahami fobia, satu langkah pada satu waktu.</h2>
          </div>
          <p className="section-description">
            Sistem berfokus pada tiga kategori: fobia spesifik, fobia sosial,
            dan agorafobia. Pengalaman setiap orang dapat berbeda.
          </p>
        </div>
        <div className="phobia-grid">
          {phobiaTypes.map((type) => (
            <article className="phobia-card" key={type.number}>
              <div className={`phobia-art ${type.color}`} aria-hidden="true">
                <span className={`phobia-shape ${type.shape}`} />
                <span className="phobia-number">{type.number}</span>
                <span className="phobia-sparkle">✳</span>
              </div>
              <div className="phobia-info">
                <p className="phobia-name">{type.code}</p>
                <h3>{type.title}</h3>
                <p className="phobia-description">{type.description}</p>
                <a className="card-link" href="#cara-kerja" aria-label={`Pelajari ${type.name}`}>
                  <ArrowIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="cara-kerja">
        <div className="section-shell">
          <div className="process-heading">
            <p className="eyebrow"><span className="eyebrow-dot dot-purple" /> LANGKAH YANG TERARAH</p>
            <h2>Mulai dengan memahami.</h2>
            <p>
              Sistem menggunakan gejala, bobot pakar, dan tingkat keyakinan
              pengguna untuk menghitung Certainty Factor setiap kategori.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.number}>
                <div className="step-top">
                  <span className={`step-number step-color-${index + 1}`}>{step.number}</span>
                  {index < steps.length - 1 && <span className="step-connector" aria-hidden="true" />}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="disclaimer">
            <span className="disclaimer-mark" aria-hidden="true">!</span>
            <p>
              <strong>Catatan penting</strong>
              Hasil sistem merupakan informasi skrining awal dan bukan
              diagnosis. Untuk penilaian dan bantuan lebih lanjut, konsultasikan
              dengan psikolog atau tenaga kesehatan mental.
            </p>
          </div>
        </div>
      </section>

      <section className="closing-section section-shell">
        <div className="closing-card">
          <div className="closing-decoration decoration-one" aria-hidden="true" />
          <div className="closing-decoration decoration-two" aria-hidden="true" />
          <Sparkle className="closing-sparkle" />
          <p className="eyebrow">MULAI DARI LANGKAH KECIL</p>
          <h2>
            Memahami diri adalah
            <br />
            bentuk keberanian.
          </h2>
          <p className="closing-copy">
            Pelajari proses skrining awal dan temukan informasi yang kamu
            butuhkan.
          </p>
          <Link className="button button-light" href="/konsultasi">
            Mulai konsultasi
            <ArrowIcon />
          </Link>
          <span className="closing-caption">RUANGRASA · TEMANI LANGKAHMU</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="brand footer-brand" href="#beranda">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>
              Ruang<span className="brand-accent">Rasa</span>
            </span>
          </a>
          <p>Sistem pakar identifikasi awal fobia dengan forward chaining dan Certainty Factor.</p>
          <a href="#beranda" className="back-to-top">Kembali ke atas ↑</a>
          <span className="footer-disclaimer">Bukan pengganti konsultasi profesional.</span>
        </div>
      </footer>
    </main>
  );
}
