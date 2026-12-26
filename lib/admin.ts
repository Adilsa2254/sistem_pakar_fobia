import "server-only";
import type { ConsultationResult, HypothesisCode } from "@/lib/consultation";
import { getPool } from "@/lib/db";

type AdminHistoryRow = {
  id: string;
  username: string;
  completed_at: Date;
  f01_percentage: string;
  f02_percentage: string;
  f03_percentage: string;
};

const hypothesisNames: Record<HypothesisCode, string> = {
  F01: "Fobia spesifik",
  F02: "Fobia sosial",
  F03: "Agorafobia",
};

export async function getAdminOverview() {
  const pool = getPool();
  const [users, consultations, history] = await Promise.all([
    pool.query<{ count: string }>("SELECT COUNT(*) FROM app_users"),
    pool.query<{ count: string }>("SELECT COUNT(*) FROM app_consultations"),
    pool.query<AdminHistoryRow>(
      `SELECT c.id, u.username, c.completed_at,
              c.f01_percentage, c.f02_percentage, c.f03_percentage
       FROM app_consultations AS c
       JOIN app_users AS u ON u.id = c.user_id
       ORDER BY c.completed_at DESC`,
    ),
  ]);

  return {
    userCount: Number(users.rows[0].count),
    consultationCount: Number(consultations.rows[0].count),
    history: history.rows.map((row) => ({
      id: row.id,
      username: row.username,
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
      ].sort((a, b) => b.percentage - a.percentage) satisfies ConsultationResult[],
    })),
  };
}
