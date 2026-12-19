"use client";

import { useState } from "react";
import Icon from "@/components/ui/icon";
import { initialSkills, skillSuggestions } from "@/data/mock-delegation";

// Le champ de tags et les suggestions cliquables.
export default function SkillPicker() {
  const [skills, setSkills] = useState<string[]>(initialSkills);

  function addSkill(skill: string) {
    // includes évite d'ajouter deux fois la même compétence.
    setSkills((current) => (current.includes(skill) ? current : [...current, skill]));
  }

  function removeSkill(skill: string) {
    setSkills((current) => current.filter((item) => item !== skill));
  }

  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-navy">Compétences recherchées</p>
      <div
        role="group"
        aria-label="Compétences sélectionnées"
        className="flex min-h-12 flex-wrap items-center gap-2 rounded-md border border-primary bg-white p-2"
      >
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-2 rounded bg-surface-blue px-3 py-1 text-xs text-navy"
          >
            {skill}
            <button
              type="button"
              aria-label={`Retirer ${skill}`}
              onClick={() => removeSkill(skill)}
              className="text-navy hover:text-danger"
            >
              <Icon name="close" className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {skillSuggestions.map((skill) => (
          <li key={skill}>
            <button
              type="button"
              disabled={skills.includes(skill)}
              onClick={() => addSkill(skill)}
              className="rounded bg-surface-muted px-3 py-1.5 text-xs text-navy hover:bg-surface-blue disabled:cursor-default disabled:opacity-50"
            >
              {skill}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
