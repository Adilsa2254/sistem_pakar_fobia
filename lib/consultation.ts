export type HypothesisCode = "F01" | "F02" | "F03";

type Symptom = {
  code: string;
  prompt: string;
  weights: Partial<Record<HypothesisCode, number>>;
};

export type ConsultationResult = {
  code: HypothesisCode;
  name: string;
  percentage: number;
  contributions: ConsultationContribution[];
};

export type ConsultationContribution = {
  symptomCode: string;
  prompt: string;
  userWeight: number;
  expertWeight: number;
  symptomCf: number;
  combinedBefore: number;
  combinedAfter: number;
};

export const symptoms: Symptom[] = [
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

export const answerOptions = [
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

const allowedAnswers = new Set(answerOptions.map((option) => option.value));

export function isValidConsultationAnswers(
  value: unknown,
): value is number[] {
  return (
    Array.isArray(value) &&
    value.length === symptoms.length &&
    value.every(
      (answer: unknown): answer is number =>
        typeof answer === "number" && allowedAnswers.has(answer),
    )
  );
}

export function getRiskLevel(percentage: number) {
  if (percentage < 20) {
    return "Di bawah ambang risiko";
  }

  if (percentage < 50) {
    return "Risiko ringan";
  }

  if (percentage < 80) {
    return "Risiko sedang";
  }

  return "Risiko berat";
}

export function calculateResults(
  answers: readonly (number | null)[],
): ConsultationResult[] {
  return hypotheses
    .map((hypothesis) => {
      let combined = 0;
      const contributions: ConsultationContribution[] = [];

      symptoms.forEach((symptom, index) => {
        const expertWeight = symptom.weights[hypothesis.code];
        const userWeight = answers[index];

        if (expertWeight === undefined || userWeight === null || userWeight === undefined) {
          return;
        }

        const symptomCf = expertWeight * userWeight;
        const combinedBefore = combined;
        combined = combinedBefore + symptomCf * (1 - combinedBefore);
        contributions.push({
          symptomCode: symptom.code,
          prompt: symptom.prompt,
          userWeight,
          expertWeight,
          symptomCf,
          combinedBefore,
          combinedAfter: combined,
        });
      });

      return {
        ...hypothesis,
        percentage: combined * 100,
        contributions,
      };
    })
    .sort((a, b) => b.percentage - a.percentage);
}
