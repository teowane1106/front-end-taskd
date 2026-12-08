"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/icon";

const suggestions = ["Web Design", "Java", "Marketing", "DevOps", "Arduino", "IA", "Developpement mobile"];

// Le contenu de l'étape Compétences.
export default function SkillsContent() {
  const [skills, setSkills] = useState(["Web Design", "UX/UI Design"]);

  // On ajoute une compétence de démonstration, sans doublon.
  const addSkill = (skill: string) => {
    setSkills((current) => (current.includes(skill) ? current : [...current, skill]));
  };

  // On retire la compétence cliquée.
  const removeSkill = (skill: string) => {
    setSkills((current) => current.filter((item) => item !== skill));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="overflow-hidden rounded-2xl bg-[#b9d4ea]">
        {/* Image la plus proche visuellement dans le pack ; correspondance à confirmer. */}
        <Image
          src="/assets/portraits/collaborator-woman-portrait.png"
          alt="Portrait professionnel"
          width={720}
          height={760}
          className="h-full min-h-[420px] w-full object-cover"
        />
      </div>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold text-navy">Compétences recherchées</label>
          <div className="flex min-h-12 flex-wrap gap-2 rounded-md border border-primary p-2">
            {skills.map((skill) => (
              <span key={skill} className="inline-flex items-center gap-2 rounded bg-[#eaf6fd] px-3 py-1 text-xs text-navy">
                {skill}
                <button type="button" aria-label={`Retirer ${skill}`} onClick={() => removeSkill(skill)}>
                  <Icon name="close" className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggestions.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => addSkill(skill)}
                className="rounded bg-[#f2f2f2] px-3 py-1.5 text-xs text-navy hover:bg-[#e8f5fc]"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-navy" htmlFor="level">Niveau</label>
          <select id="level" defaultValue="Expert" className="h-12 w-full rounded-md border border-field-border px-4 text-sm">
            <option>Expert</option>
          </select>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-navy">Budget alloué</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-12 w-24 items-center justify-center rounded-md bg-navy text-sm font-semibold text-white">XOF</div>
            <input aria-label="Budget minimum" defaultValue="30000" className="h-12 w-28 rounded-md border border-field-border px-3 text-sm" />
            <span className="text-sm text-muted">à</span>
            <input aria-label="Budget maximum" defaultValue="60000" className="h-12 w-28 rounded-md border border-field-border px-3 text-sm" />
          </div>
          <div className="mt-5 flex items-center justify-between border-b border-[#e2e8ed] pb-3 text-sm">
            <span className="text-muted">Plage du budget</span>
            <span className="font-semibold text-navy">XOF 15000 - 25000</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          <Link href="/delegueur/offres/nouvelle/pieces-jointes" className="inline-flex rounded-md border border-primary px-8 py-3 text-sm font-medium text-primary hover:bg-surface-blue">Précédent</Link>
          <Link href="/delegueur/offres/nouvelle/tests" className="inline-flex rounded-md bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-brand-dark">Suivant</Link>
        </div>
      </div>
    </div>
  );
}
