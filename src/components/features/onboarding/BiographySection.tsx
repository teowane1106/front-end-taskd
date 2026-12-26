import { cvPlaceholders } from "@/data/mock-cv";
import { cvSectionClass, cvSectionTitleClass } from "./cvFieldClasses";
import CvField from "./CvField";

interface BiographySectionProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

// Carte « Biographie » : texte libre du collaborateur.
export default function BiographySection({
  value,
  onChange,
  disabled = false,
}: BiographySectionProps) {
  return (
    <section className={cvSectionClass}>
      <h2 className={cvSectionTitleClass}>Biographie</h2>
      <div className="mt-6">
        <CvField
          id="cv-biography"
          placeholder={cvPlaceholders.biography}
          value={value}
          onChange={onChange}
          multiline
          disabled={disabled}
        />
      </div>
    </section>
  );
}
