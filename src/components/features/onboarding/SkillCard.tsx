import { cvPlaceholders, type SkillDraft } from "@/data/mock-cv";
import { cvFrameClass, cvRemoveButtonClass } from "./cvFieldClasses";
import CvField from "./CvField";

interface SkillCardProps {
  skill: SkillDraft;
  canRemove: boolean;
  onChange: (patch: Partial<SkillDraft>) => void;
  onRemove: () => void;
  disabled?: boolean;
}

// Un bloc de compétence : nom et fonction dans un cadre bordé.
export default function SkillCard({
  skill,
  canRemove,
  onChange,
  onRemove,
  disabled = false,
}: SkillCardProps) {
  return (
    <div className={cvFrameClass}>
      <div className="space-y-4">
        <CvField
          id={`${skill.id}-name`}
          label="Nom de la compétence"
          placeholder={cvPlaceholders.skillName}
          value={skill.name}
          onChange={(name) => onChange({ name })}
          disabled={disabled}
        />
        <CvField
          id={`${skill.id}-function`}
          label="Fonction"
          placeholder={cvPlaceholders.skillFunction}
          value={skill.function}
          onChange={(functionValue) => onChange({ function: functionValue })}
          multiline
          disabled={disabled}
        />
      </div>

      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          className={cvRemoveButtonClass}
        >
          Supprimer cette compétence
        </button>
      )}
    </div>
  );
}
