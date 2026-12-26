import type { SkillDraft } from "@/data/mock-cv";
import {
  cvAddButtonClass,
  cvSectionClass,
  cvSectionTitleClass,
} from "./cvFieldClasses";
import SkillCard from "./SkillCard";

interface SkillSectionProps {
  skills: SkillDraft[];
  onAdd: () => void;
  onChange: (id: string, patch: Partial<SkillDraft>) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

// Carte « Compétence » : blocs empilés + bouton d'ajout corrigé.
export default function SkillSection({
  skills,
  onAdd,
  onChange,
  onRemove,
  disabled = false,
}: SkillSectionProps) {
  return (
    <section className={cvSectionClass}>
      <h2 className={cvSectionTitleClass}>Compétence</h2>
      <div className="mt-6 space-y-4">
        {skills.map((skill, index) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            canRemove={index > 0}
            disabled={disabled}
            onChange={(patch) => onChange(skill.id, patch)}
            onRemove={() => onRemove(skill.id)}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onAdd}
        disabled={disabled}
        className={`mt-6 ${cvAddButtonClass}`}
      >
        Ajouter une compétence
      </button>
    </section>
  );
}
