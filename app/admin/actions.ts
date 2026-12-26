"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { getPool } from "@/lib/db";

export async function deleteConsultationHistory(id: unknown) {
  const user = await getCurrentUser();

  if (!user || user.role !== "admin") {
    throw new Error("Admin access is required.");
  }

  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) {
    throw new Error("Invalid consultation ID.");
  }

  const result = await getPool().query(
    "DELETE FROM app_consultations WHERE id = $1 RETURNING id",
    [id],
  );

  if (result.rowCount !== 1) {
    throw new Error("Consultation history was not found.");
  }

  revalidatePath("/admin");
  revalidatePath("/profil");
}
