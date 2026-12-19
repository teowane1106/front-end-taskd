"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "@/components/ui/button";
import { offerSample } from "@/data/mock-delegation";

// Le formulaire de la maquette 8 : nom de l'offre et budget général.
export default function CreateOfferContent() {
  // Etat local : sera remplacé par une API quand le parcours sera branché.
  const [name, setName] = useState<string>(offerSample.name);
  const [minBudget, setMinBudget] = useState<string>(offerSample.minBudget);
  const [maxBudget, setMaxBudget] = useState<string>(offerSample.maxBudget);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="max-w-xl">
        <label htmlFor="offer-name" className="block font-bold text-navy">
          Nom de l’offre
        </label>
        <input
          id="offer-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="mt-3 h-12 w-full rounded-md border border-primary px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        />

        {/* La maquette écrit « Budjet » : on garde son libellé tel quel. */}
        <p className="mt-7 font-bold text-navy">Budjet général</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-md bg-select font-bold text-white">
            {offerSample.currency}
          </span>
          <label htmlFor="offer-min" className="sr-only">Budget minimum</label>
          <input
            id="offer-min"
            value={minBudget}
            onChange={(event) => setMinBudget(event.target.value)}
            inputMode="numeric"
            className="h-12 flex-1 rounded-md border border-line px-4 text-base font-semibold text-title focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <label htmlFor="offer-max" className="sr-only">Budget maximum</label>
          <input
            id="offer-max"
            value={maxBudget}
            onChange={(event) => setMaxBudget(event.target.value)}
            inputMode="numeric"
            className="h-12 flex-1 rounded-md border border-line px-4 text-base font-semibold text-title focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="mt-8 flex justify-center lg:justify-end">
          <Button href="/delegueur/offres/nouvelle/tache" size="lg" className="w-full max-w-52">
            Ajouter une tâche
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-center bg-image-backdrop lg:justify-end">
        <Image
          src="/assets/illustrations/person-at-desk-illustration.png"
          alt="Personne travaillant à son bureau"
          width={680}
          height={520}
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}
