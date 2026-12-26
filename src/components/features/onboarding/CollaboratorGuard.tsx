"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { getSessionAccountType, getSessionToken } from "@/lib/session";

// Abonnement minimal : la session change lors d'une navigation, pas en continu.
const subscribe = () => () => {};

function isCollaboratorSession(): boolean {
  return Boolean(getSessionToken()) && getSessionAccountType() === "collaborator";
}

// Garde côté client : réserve une page aux collaborateurs connectés.
export default function CollaboratorGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  // Le rendu serveur et le premier rendu client valent false : pas d'écart d'hydratation.
  const isAllowed = useSyncExternalStore(subscribe, isCollaboratorSession, () => false);

  useEffect(() => {
    const accountType = getSessionAccountType();
    if (!getSessionToken() || !accountType) {
      router.replace("/login");
    } else if (accountType !== "collaborator") {
      router.replace("/non-autorise");
    }
  }, [router]);

  return isAllowed ? (
    <>{children}</>
  ) : (
    <main className="min-h-screen bg-canvas" aria-busy="true" />
  );
}
