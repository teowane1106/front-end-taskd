import { cvFieldClass, cvLabelClass } from "./cvFieldClasses";

interface CvFieldProps {
  id: string;
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  disabled?: boolean;
}

// Champ texte ou textarea réutilisable dans les cartes du CV.
export default function CvField({
  id,
  label,
  placeholder,
  value,
  onChange,
  multiline = false,
  disabled = false,
}: CvFieldProps) {
  const controlClass = multiline
    ? `${cvFieldClass} min-h-40 py-3 leading-6`
    : `${cvFieldClass} h-12`;

  return (
    <div>
      {label && (
        <label htmlFor={id} className={cvLabelClass}>
          {label}
        </label>
      )}
      {multiline ? (
        <textarea
          id={id}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={controlClass}
        />
      ) : (
        <input
          id={id}
          type="text"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={controlClass}
        />
      )}
    </div>
  );
}
