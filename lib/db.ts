import "server-only";
import { Pool } from "pg";

const globalForPostgres = globalThis as typeof globalThis & {
  postgresPool?: Pool;
};

export function getPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!globalForPostgres.postgresPool) {
    const databaseUrl = new URL(connectionString);
    const sslMode = databaseUrl.searchParams.get("sslmode")?.toLowerCase();

    if (sslMode === "prefer" || sslMode === "require" || sslMode === "verify-ca") {
      databaseUrl.searchParams.set("sslmode", "verify-full");
    }

    globalForPostgres.postgresPool = new Pool({
      connectionString: databaseUrl.toString(),
      max: 1,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
  }

  return globalForPostgres.postgresPool;
}
