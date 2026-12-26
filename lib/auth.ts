import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { cache } from "react";
import { cookies } from "next/headers";
import { getPool } from "@/lib/db";

const sessionCookieName = "ruangrasa_session";
const sessionDurationMs = 14 * 24 * 60 * 60 * 1000;
const dummyPasswordHash = bcrypt.hash(randomBytes(32).toString("hex"), 12);

export type SafeUser = {
  id: string;
  username: string;
  role: "user" | "admin";
  createdAt: Date;
};

type UserRow = {
  id: string;
  username: string;
  role: string;
  password_hash: string;
  created_at: Date;
};

type SafeUserRow = Omit<UserRow, "password_hash">;

export class UsernameTakenError extends Error {}

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function toSafeUser(user: SafeUserRow): SafeUser {
  return {
    id: user.id,
    username: user.username,
    role: user.role === "admin" ? "admin" : "user",
    createdAt: user.created_at,
  };
}

export async function createAccount(username: string, password: string) {
  const id = randomUUID();
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const result = await getPool().query<SafeUserRow>(
      `INSERT INTO app_users (id, username, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, username, role, created_at`,
      [id, username, passwordHash],
    );

    return toSafeUser(result.rows[0]);
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "23505"
    ) {
      throw new UsernameTakenError();
    }

    throw error;
  }
}

export async function verifyCredentials(username: string, password: string) {
  const result = await getPool().query<UserRow>(
    `SELECT id, username, role, password_hash, created_at
     FROM app_users
     WHERE username = $1`,
    [username],
  );
  const user = result.rows[0];
  const passwordHash = user?.password_hash ?? (await dummyPasswordHash);
  const passwordMatches = await bcrypt.compare(password, passwordHash);

  return user && passwordMatches ? toSafeUser(user) : null;
}

export async function startSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + sessionDurationMs);

  await getPool().query("DELETE FROM app_sessions WHERE expires_at <= NOW()");
  await getPool().query(
    `INSERT INTO app_sessions (token_hash, user_id, expires_at)
     VALUES ($1, $2, $3)`,
    [hashSessionToken(token), userId, expiresAt],
  );

  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  });
}

export async function endSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;

  if (token && /^[\w-]{43}$/.test(token)) {
    await getPool().query("DELETE FROM app_sessions WHERE token_hash = $1", [
      hashSessionToken(token),
    ]);
  }

  cookieStore.delete(sessionCookieName);
}

export const getCurrentUser = cache(async (): Promise<SafeUser | null> => {
  const token = (await cookies()).get(sessionCookieName)?.value;

  if (!token || !/^[\w-]{43}$/.test(token)) {
    return null;
  }

  const result = await getPool().query<SafeUserRow>(
    `SELECT u.id, u.username, u.role, u.created_at
     FROM app_sessions AS s
     JOIN app_users AS u ON u.id = s.user_id
     WHERE s.token_hash = $1
       AND s.expires_at > NOW()`,
    [hashSessionToken(token)],
  );
  const user = result.rows[0];

  return user ? toSafeUser(user) : null;
});
