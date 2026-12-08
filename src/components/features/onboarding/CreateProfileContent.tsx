"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { profileOptions } from "@/data/mock-profiles";
import ProfileIntro from "./ProfileIntro";
import ProfileWizardCard from "./ProfileWizardCard";

// Contenu de la page "Compléter votre profil" (après inscription).
export default function CreateProfileContent() {
  const router = useRouter();
  // Une seule option sélectionnable (décision confirmée).
  const [selectedId, setSelectedId] = useState<string>(profileOptions[0]?.id ?? "");

  function handleAddProfile(): void {
    // Ouvre la page d'ajout de profil (contenu à créer depuis la prochaine maquette).
    router.push("/collaborateur/profil/nouveau");
  }

  function handleNext(): void {
    // Décision confirmée : "Suivant" mène au dashboard (maquette à fournir).
    // Route provisoire : dashboard délégueur/offres existant.
    router.push("/delegueur/offres");
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-14 lg:px-[48px]">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <ProfileIntro backHref="/register" />

          <ProfileWizardCard
            options={profileOptions}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onAddProfile={handleAddProfile}
            previousHref="/register"
            onNext={handleNext}
          />
        </div>
      </div>
    </main>
  );
}
