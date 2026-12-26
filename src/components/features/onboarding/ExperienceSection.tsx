import type { ExperienceDraft } from "@/data/mock-cv";
import {
  cvAddButtonClass,
  cvSectionClass,
  cvSectionTitleClass,
} from "./cvFieldClasses";
import ExperienceCard from "./ExperienceCard";

interface ExperienceSectionProps {
  experiences: ExperienceDraft[];
  onAdd: () => void;
  onChange: (id: string, patch: Partial<ExperienceDraft>) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

// Carte « Expérience » : blocs empilés + bouton d'ajout.
export default function ExperienceSection({
  experiences,
  onAdd,
  onChange,
  onRemove,
  disabled = false,
}: ExperienceSectionProps) {
  return (
    <section className={cvSectionClass}>
      <h2 className={cvSectionTitleClass}>Expérience</h2>
      <div className="mt-6 space-y-4">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            canRemove={index > 0}
            disabled={disabled}
            onChange={(patch) => onChange(experience.id, patch)}
            onRemove={() => onRemove(experience.id)}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onAdd}
        disabled={disabled}
        className={`mt-6 ${cvAddButtonClass}`}
      >
        Ajouter une Expérience
      </button>
    </section>
  );
}
