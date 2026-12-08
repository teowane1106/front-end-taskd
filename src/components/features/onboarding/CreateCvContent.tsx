"use client";

import Link from "next/link";
import Icon from "@/components/ui/icon";

// Le contenu de la page "Créer votre CV".
export default function CreateCvContent() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-[1360px] px-[clamp(20px,3vw,48px)] py-10 sm:py-14">
        <Link href="/collaborateur/profil" className="inline-flex items-center gap-2 text-sm text-navy hover:text-primary">
          <Icon name="arrowLeft" className="h-4 w-4" />
          Retour
        </Link>
        <h1 className="mt-6 text-4xl font-bold text-navy">Créer votre CV</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted">
          Compléter votre CV vous permettra de vous positionner auprès d’un délégueur de tâche
        </p>

        <div className="mt-6 flex justify-center">
          <input
            aria-label="Entrer votre fonction"
            placeholder="Entrer votre fonction"
            className="h-11 w-full max-w-md rounded-md border border-field-border px-4 text-sm"
          />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-semibold text-navy">Expérience</h2>
              <div className="mt-6 space-y-4 border border-[#f0f0f0] p-4">
                <input aria-label="Nom de l’expérience" placeholder="Nom de l’expérience" className="h-10 w-full rounded border border-field-border px-3 text-sm" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs text-muted">Date</p>
                    <div className="grid grid-cols-2 gap-2">
                      <select aria-label="Mois de début" className="h-10 rounded border border-field-border px-2 text-sm"><option>Décembre</option></select>
                      <select aria-label="Année de début" className="h-10 rounded border border-field-border px-2 text-sm"><option>2022</option></select>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs text-muted">Date</p>
                    <div className="grid grid-cols-2 gap-2">
                      <select aria-label="Mois de fin" className="h-10 rounded border border-field-border px-2 text-sm"><option>Novembre</option></select>
                      <select aria-label="Année de fin" className="h-10 rounded border border-field-border px-2 text-sm"><option>2023</option></select>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-xs text-muted" htmlFor="activity">Activité</label>
                  <textarea id="activity" defaultValue="Conception de site web" className="min-h-28 w-full rounded border border-field-border px-3 py-2 text-sm" />
                </div>
              </div>
              <button type="button" className="mt-5 rounded-md border border-primary px-4 py-2 text-sm text-primary">Ajouter une Expérience</button>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-semibold text-navy">Compétence</h2>
              <div className="mt-6 space-y-4 border border-[#f0f0f0] p-4">
                <input aria-label="Nom de la compétence" placeholder="Nom de la compétence" className="h-10 w-full rounded border border-field-border px-3 text-sm" />
                <div>
                  <label className="mb-2 block text-xs text-muted" htmlFor="skill-function">Fonction</label>
                  <textarea id="skill-function" className="min-h-28 w-full rounded border border-field-border px-3 py-2 text-sm" />
                </div>
              </div>
              {/* Le libellé reprend exactement la maquette, même s'il semble incohérent. */}
              <button type="button" className="mt-5 rounded-md border border-primary px-4 py-2 text-sm text-primary">Ajouter une Expérience</button>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-semibold text-navy">Biographie</h2>
              <textarea
                aria-label="Biographie"
                defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum. Posuere non auctor scelerisque donec cursus turpis in gravida."
                className="mt-6 min-h-80 w-full rounded border border-field-border px-3 py-3 text-sm leading-6 text-muted"
              />
            </section>
            <button type="button" className="w-full rounded-md bg-primary px-6 py-3 text-sm font-medium text-white">Enregistrer</button>
          </div>
        </div>
      </div>
    </main>
  );
}
