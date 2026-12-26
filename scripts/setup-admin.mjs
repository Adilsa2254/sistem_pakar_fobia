import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import pg from "pg";

const password = process.env.ADMIN_PASSWORD;

if (!password) {
  throw new Error("Set ADMIN_PASSWORD in .env.local before running admin:setup.");
}

if (
  password.length < 16 ||
  Buffer.byteLength(password, "utf8") > 72 ||
  !/[a-z]/.test(password) ||
  !/[A-Z]/.test(password) ||
  !/[0-9]/.test(password) ||
  !/[^A-Za-z0-9]/.test(password)
) {
  throw new Error(
    "ADMIN_PASSWORD must be 16+ characters with lowercase, uppercase, a number, and a symbol.",
  );
}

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
  const passwordHash = await bcrypt.hash(password, 12);
  const existingAdmin = await client.query(
    `UPDATE app_users
     SET password_hash = $1, role = 'admin'
     WHERE LOWER(username) = 'admin'
     RETURNING id`,
    [passwordHash],
  );

  if (existingAdmin.rowCount === 0) {
    await client.query(
      `INSERT INTO app_users (id, username, password_hash, role)
       VALUES ($1, 'admin', $2, 'admin')`,
      [randomUUID(), passwordHash],
    );
  }

  console.log("Admin account is ready. The password is stored as a hash.");
} finally {
  await client.end();
}
