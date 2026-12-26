"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import {
  calculateResults,
  isValidConsultationAnswers,
} from "@/lib/consultation";
import { saveConsultationResults } from "@/lib/consultation-history";

export async function saveConsultation(answers: unknown) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Login diperlukan untuk menyimpan hasil konsultasi.");
  }

  if (!isValidConsultationAnswers(answers)) {
    throw new Error("Jawaban konsultasi tidak valid.");
  }

  await saveConsultationResults(user.id, answers, calculateResults(answers));
  revalidatePath("/profil");
}
