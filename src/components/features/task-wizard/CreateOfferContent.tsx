"use client";

import Image from "next/image";
import { useState } from "react";
import Button from "@/components/ui/button";
import { offerSample } from "@/data/mock-delegation";
import {
  wizardFieldBaseClass,
  wizardPrimaryFieldClass,
} from "./wizardFieldClasses";

const amountClass = `${wizardFieldBaseClass} h-12 flex-1 border border-line text-base font-semibold`;

// Le formulaire de la maquette 8 : nom de l'offre et budget général.
export default function CreateOfferContent() {
  // Champs vides : les exemples de la maquette servent de placeholders.
  const [name, setName] = useState<string>("");
  const [minBudget, setMinBudget] = useState<string>("");
  const [maxBudget, setMaxBudget] = useState<string>("");

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="max-w-xl">
        <label htmlFor="offer-name" className="block font-bold text-navy">
          Nom de l’offre
        </label>
        <input
          id="offer-name"
          value={name}
          placeholder={offerSample.name}
          onChange={(event) => setName(event.target.value)}
          className={`mt-3 ${wizardPrimaryFieldClass}`}
        />

        <p className="mt-7 font-bold text-navy">Budget général</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-md bg-select font-bold text-white">
            {offerSample.currency}
          </span>
          <label htmlFor="offer-min" className="sr-only">Budget minimum</label>
          <input
            id="offer-min"
            value={minBudget}
            placeholder={offerSample.minBudget}
            onChange={(event) => setMinBudget(event.target.value)}
            inputMode="numeric"
            className={amountClass}
          />
          <label htmlFor="offer-max" className="sr-only">Budget maximum</label>
          <input
            id="offer-max"
            value={maxBudget}
            placeholder={offerSample.maxBudget}
            onChange={(event) => setMaxBudget(event.target.value)}
            inputMode="numeric"
            className={amountClass}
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
