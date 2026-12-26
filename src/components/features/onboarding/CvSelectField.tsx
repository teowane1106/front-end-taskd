import type { CvSelectOption } from "@/data/mock-cv";
import { cvSelectClass } from "./cvFieldClasses";

interface CvSelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: CvSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

// Select avec libellé masqué, utilisé dans les plages de dates.
export default function CvSelectField({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
}: CvSelectFieldProps) {
  return (
    <>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className={cvSelectClass}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </>
  );
}
