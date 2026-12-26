import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default function ConsultationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <main className="consultation-page">
          <div className="consult-shell">
            <p className="consult-lead">Memeriksa sesi login...</p>
          </div>
        </main>
      }
    >
      <ConsultationGate>{children}</ConsultationGate>
    </Suspense>
  );
}

async function ConsultationGate({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth?mode=login&next=%2Fkonsultasi");
  }

  return children;
}
