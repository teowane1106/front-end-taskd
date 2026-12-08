"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Le contenu de la page "Associez une ou plusieurs tâches".
export default function CreateOfferContent() {
  // Ces valeurs restent locales pour la démonstration.
  const [name, setName] = useState("Conception de site Web");
  const [minBudget, setMinBudget] = useState("30000");
  const [maxBudget, setMaxBudget] = useState("60000");

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div className="max-w-xl">
        <label className="block text-sm font-medium text-navy" htmlFor="offer-name">
          Nom de l’offre
        </label>
        <input
          id="offer-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-3 h-12 w-full rounded-md border border-field-border px-4 text-sm"
        />

        <label className="mt-6 block text-sm font-medium text-navy" htmlFor="offer-min">
          Budget général
        </label>
        <div className="mt-3 flex max-w-md gap-3">
          <div className="flex h-12 w-24 items-center justify-center rounded-md bg-navy text-sm font-semibold text-white">
            XOF
          </div>
          <input
            id="offer-min"
            value={minBudget}
            onChange={(e) => setMinBudget(e.target.value)}
            className="h-12 flex-1 rounded-md border border-field-border px-4 text-sm"
          />
        </div>
        <input
          aria-label="Budget général maximum"
          value={maxBudget}
          onChange={(e) => setMaxBudget(e.target.value)}
          className="mt-3 h-12 w-full max-w-md rounded-md border border-field-border px-4 text-sm"
        />

        <div className="mt-8 flex justify-start sm:justify-end sm:max-w-md">
          {/* Cette action est locale : pas de création serveur. */}
          <Link
            href="/delegueur/offres/nouvelle/tache"
            className="inline-flex rounded-md bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Ajouter une tâche
          </Link>
        </div>
      </div>

      <div className="flex justify-center lg:justify-end">
        <Image
          src="/assets/illustrations/person-at-desk-illustration.png"
          alt="Illustration d'une personne à son bureau"
          width={680}
          height={520}
          className="h-auto w-full max-w-2xl"
        />
      </div>
    </div>
  );
}
