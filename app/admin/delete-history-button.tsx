"use client";

import { useState, useTransition } from "react";
import { deleteConsultationHistory } from "@/app/admin/actions";

export function DeleteHistoryButton({
  id,
  username,
}: {
  id: string;
  username: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (
      !window.confirm(
        `Hapus permanen riwayat konsultasi milik ${username}? Tindakan ini tidak dapat dibatalkan.`,
      )
    ) {
      return;
    }

    setError(null);
    startTransition(async () => {
      try {
        await deleteConsultationHistory(id);
      } catch {
        setError("Riwayat gagal dihapus. Muat ulang halaman lalu coba lagi.");
      }
    });
  }

  return (
    <div className="admin-delete">
      <button
        className="admin-delete-button"
        disabled={isPending}
        onClick={handleDelete}
        type="button"
      >
        {isPending ? "Menghapus..." : "Hapus riwayat"}
      </button>
      {error && (
        <p aria-live="polite" className="admin-delete-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
