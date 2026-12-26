import "server-only";
import { randomUUID } from "node:crypto";
import {
  calculateResults,
  isValidConsultationAnswers,
  type ConsultationResult,
  type HypothesisCode,
} from "@/lib/consultation";
import { getPool } from "@/lib/db";

type ConsultationHistoryRow = {
  id: string;
  completed_at: Date;
  answers: unknown;
  f01_percentage: string;
  f02_percentage: string;
  f03_percentage: string;
};

const hypothesisNames: Record<HypothesisCode, string> = {
  F01: "Fobia spesifik",
  F02: "Fobia sosial",
  F03: "Agorafobia",
};

export async function saveConsultationResults(
  userId: string,
  answers: number[],
  results: ConsultationResult[],
) {
  const scores = new Map(results.map((result) => [result.code, result.percentage]));
  const f01 = scores.get("F01");
  const f02 = scores.get("F02");
  const f03 = scores.get("F03");

  if (f01 === undefined || f02 === undefined || f03 === undefined) {
    throw new Error("Consultation results are incomplete.");
  }

  await getPool().query(
    `INSERT INTO app_consultations
       (id, user_id, answers, f01_percentage, f02_percentage, f03_percentage)
     VALUES ($1, $2, $3::jsonb, $4, $5, $6)`,
    [randomUUID(), userId, JSON.stringify(answers), f01, f02, f03],
  );
}

export async function getConsultationHistory(userId: string) {
  const result = await getPool().query<ConsultationHistoryRow>(
    `SELECT id, completed_at, answers, f01_percentage, f02_percentage, f03_percentage
     FROM app_consultations
     WHERE user_id = $1
     ORDER BY completed_at DESC`,
    [userId],
  );

  return result.rows.map((row) => {
    if (isValidConsultationAnswers(row.answers)) {
      return {
        id: row.id,
        completedAt: row.completed_at,
        results: calculateResults(row.answers),
      };
    }

    return {
      id: row.id,
      completedAt: row.completed_at,
      results: [
        {
          code: "F01" as const,
          name: hypothesisNames.F01,
          percentage: Number(row.f01_percentage),
          contributions: [],
        },
        {
          code: "F02" as const,
          name: hypothesisNames.F02,
          percentage: Number(row.f02_percentage),
          contributions: [],
        },
        {
          code: "F03" as const,
          name: hypothesisNames.F03,
          percentage: Number(row.f03_percentage),
          contributions: [],
        },
      ].sort((a, b) => b.percentage - a.percentage),
    };
  });
}
