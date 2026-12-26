import { readFile } from "node:fs/promises";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing from .env.local.");
}

const client = new pg.Client({
  connectionString: verifiedConnectionString(process.env.DATABASE_URL),
  connectionTimeoutMillis: 10_000,
});

function verifiedConnectionString(value) {
  const databaseUrl = new URL(value);
  const sslMode = databaseUrl.searchParams.get("sslmode")?.toLowerCase();

  if (sslMode === "prefer" || sslMode === "require" || sslMode === "verify-ca") {
    databaseUrl.searchParams.set("sslmode", "verify-full");
  }

  return databaseUrl.toString();
}

try {
  await client.connect();
  const schema = await readFile(
    new URL("../db/schema.sql", import.meta.url),
    "utf8",
  );
  await client.query(schema);
  console.log("Neon schema is ready.");
} finally {
  await client.end();
}
