import "server-only";
import type { ConsultationResult, HypothesisCode } from "@/lib/consultation";
import { getPool } from "@/lib/db";

type AdminHistoryRow = {
  id: string;
  user_id: string;
  username: string;
  completed_at: Date;
  f01_percentage: string;
  f02_percentage: string;
  f03_percentage: string;
};

type AdminUserRow = {
  id: string;
  username: string;
};

type AdminHistoryEntry = {
  id: string;
  completedAt: Date;
  results: ConsultationResult[];
};

type AdminUser = {
  id: string;
  username: string;
  history: AdminHistoryEntry[];
};

const hypothesisNames: Record<HypothesisCode, string> = {
  F01: "Fobia spesifik",
  F02: "Fobia sosial",
  F03: "Agorafobia",
};

export async function getAdminOverview() {
  const pool = getPool();
  const [users, consultations, history] = await Promise.all([
    pool.query<AdminUserRow>(
      `SELECT id, username
       FROM app_users
       WHERE role = 'user'
       ORDER BY LOWER(username), username`,
    ),
    pool.query<{ count: string }>(
      `SELECT COUNT(*)
       FROM app_consultations AS c
       JOIN app_users AS u ON u.id = c.user_id
       WHERE u.role = 'user'`,
    ),
    pool.query<AdminHistoryRow>(
      `SELECT c.id, c.user_id, u.username, c.completed_at,
              c.f01_percentage, c.f02_percentage, c.f03_percentage
       FROM app_consultations AS c
       JOIN app_users AS u ON u.id = c.user_id
       WHERE u.role = 'user'
       ORDER BY c.completed_at DESC`,
    ),
  ]);

  const usersById = new Map<string, AdminUser>(
    users.rows.map((user) => [
      user.id,
      { id: user.id, username: user.username, history: [] },
    ]),
  );

  for (const row of history.rows) {
    const user = usersById.get(row.user_id);

    if (!user) {
      continue;
    }

    const results: ConsultationResult[] = [
      {
        code: "F01",
        name: hypothesisNames.F01,
        percentage: Number(row.f01_percentage),
        contributions: [],
      },
      {
        code: "F02",
        name: hypothesisNames.F02,
        percentage: Number(row.f02_percentage),
        contributions: [],
      },
      {
        code: "F03",
        name: hypothesisNames.F03,
        percentage: Number(row.f03_percentage),
        contributions: [],
      },
    ];
    results.sort((a, b) => b.percentage - a.percentage);

    user.history.push({
      id: row.id,
      completedAt: row.completed_at,
      results,
    });
  }

  return {
    userCount: users.rows.length,
    consultationCount: Number(consultations.rows[0].count),
    users: Array.from(usersById.values()),
  };
}
