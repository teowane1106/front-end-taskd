import { cvPlaceholders } from "@/data/mock-cv";
import CvField from "./CvField";

interface CvFunctionFieldProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

// Champ « fonction » centré sur la page, au-dessus des deux colonnes.
export default function CvFunctionField({
  value,
  onChange,
  disabled = false,
}: CvFunctionFieldProps) {
  return (
    <div className="mt-8 flex justify-center">
      <div className="w-full max-w-cv-field">
        <CvField
          id="cv-function"
          placeholder={cvPlaceholders.function}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </div>
  );
}
