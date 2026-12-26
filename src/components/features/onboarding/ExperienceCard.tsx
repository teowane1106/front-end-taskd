import { cvPlaceholders, type ExperienceDraft } from "@/data/mock-cv";
import { cvFrameClass, cvRemoveButtonClass } from "./cvFieldClasses";
import CvDateRangeFields from "./CvDateRangeFields";
import CvField from "./CvField";

interface ExperienceCardProps {
  experience: ExperienceDraft;
  canRemove: boolean;
  onChange: (patch: Partial<ExperienceDraft>) => void;
  onRemove: () => void;
  disabled?: boolean;
}

// Un bloc d'expérience : nom, dates et activité dans un cadre bordé.
export default function ExperienceCard({
  experience,
  canRemove,
  onChange,
  onRemove,
  disabled = false,
}: ExperienceCardProps) {
  return (
    <div className={cvFrameClass}>
      <div className="space-y-4">
        <CvField
          id={`${experience.id}-name`}
          label="Nom de l’expérience"
          placeholder={cvPlaceholders.experienceName}
          value={experience.name}
          onChange={(name) => onChange({ name })}
          disabled={disabled}
        />
        <CvDateRangeFields
          idPrefix={experience.id}
          value={experience}
          onChange={onChange}
          disabled={disabled}
        />
        <CvField
          id={`${experience.id}-activity`}
          label="Activité"
          placeholder={cvPlaceholders.activity}
          value={experience.activity}
          onChange={(activity) => onChange({ activity })}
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
          Supprimer cette expérience
        </button>
      )}
    </div>
  );
}
