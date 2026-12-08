"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/icon";

// Le contenu de l'étape Tests.
export default function TestsContent() {
  // On garde l'état des cases cochées localement.
  const [checked, setChecked] = useState([false, true, false, true]);
  const answers = ["Réponse 1", "Réponse 2", "Réponse 3", "Réponse 4"];

  return (
    <div className="space-y-6">
      <button type="button" className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm text-primary">
        <Icon name="plus" className="h-4 w-4" />
        Ajouter une Question
      </button>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <div className="rounded-md bg-[#f3f3f3] p-2">
          <div className="flex items-center justify-between rounded-md bg-[#eceff1] px-4 py-3 text-sm font-medium text-primary">
            <span className="flex items-center gap-2">
              <span className="h-8 w-1 rounded bg-primary" />
              Question 1
            </span>
            <Icon name="close" className="h-4 w-4" />
          </div>
          <div className="px-4 py-3 text-sm text-navy">Question 2</div>
          <div className="px-4 py-3 text-sm text-navy">Question 3</div>
        </div>

        <div className="rounded-xl bg-[#f3f3f3] p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              aria-label="Mettez votre question"
              placeholder="Mettez votre question"
              className="h-11 flex-1 rounded-md border border-field-border bg-white px-4 text-sm"
            />
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2 text-sm text-white">
              <Icon name="plus" className="h-4 w-4" />
              Option
            </button>
          </div>

          <p className="mt-6 text-sm text-navy">Correct</p>
          <div className="mt-3 space-y-3">
            {answers.map((answer, index) => {
              const isChecked = checked[index];
              return (
                <div key={answer} className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={`Marquer ${answer} comme correcte`}
                    onClick={() =>
                      setChecked((current) =>
                        current.map((value, i) => (i === index ? !value : value)),
                      )
                    }
                    className={`flex h-8 w-8 items-center justify-center rounded-md border ${
                      isChecked ? "border-primary bg-primary text-white" : "border-[#d5dbe1] bg-[#eceff1] text-transparent"
                    }`}
                  >
                    <Icon name="check" className="h-4 w-4" />
                  </button>
                  <input
                    aria-label={answer}
                    placeholder={answer}
                    className="h-11 flex-1 rounded-md border border-field-border bg-white px-4 text-sm"
                  />
                  <button type="button" aria-label={`Supprimer ${answer}`} className="text-[#ff3b30]">
                    <Icon name="close" className="h-5 w-5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Link href="/delegueur/offres/nouvelle/confirmation" className="inline-flex rounded-md bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-brand-dark">
        Terminer
      </Link>
    </div>
  );
}
