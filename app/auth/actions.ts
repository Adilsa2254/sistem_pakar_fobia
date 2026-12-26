"use server";

import { redirect } from "next/navigation";
import {
  createAccount,
  endSession,
  startSession,
  UsernameTakenError,
  verifyCredentials,
} from "@/lib/auth";

type AuthActionState = {
  error?: string;
};

const usernamePattern = /^[a-zA-Z0-9_]{3,30}$/;

function getString(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function safeNextPath(value: string) {
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\r\n]/.test(value)
  ) {
    return "/profil";
  }

  return value;
}

export async function authenticate(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const mode = getString(formData, "mode");
  const username = getString(formData, "username").trim().toLowerCase();
  const password = getString(formData, "password");

  if (!usernamePattern.test(username)) {
    return {
      error: "Nama pengguna harus 3-30 karakter: huruf, angka, atau garis bawah.",
    };
  }

  if (Buffer.byteLength(password, "utf8") < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return { error: "Kata sandi harus terdiri dari 8-72 byte." };
  }

  let user;

  if (mode === "signup") {
    if (username === "admin") {
      return {
        error: "Akun admin hanya dapat dibuat melalui proses setup admin.",
      };
    }

    if (password !== getString(formData, "confirmPassword")) {
      return { error: "Konfirmasi kata sandi tidak cocok." };
    }

    try {
      user = await createAccount(username, password);
    } catch (error) {
      if (error instanceof UsernameTakenError) {
        return { error: "Nama pengguna sudah digunakan." };
      }

      throw error;
    }
  } else if (mode === "login") {
    user = await verifyCredentials(username, password);

    if (!user) {
      return { error: "Nama pengguna atau kata sandi salah." };
    }
  } else {
    return { error: "Pilihan autentikasi tidak valid." };
  }

  await startSession(user.id);
  redirect(safeNextPath(getString(formData, "next")));
}

export async function logout() {
  await endSession();
  redirect("/");
}
