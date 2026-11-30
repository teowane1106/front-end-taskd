import type { InputHTMLAttributes } from "react";

// Tous les champs auront exactement la même forme.
const fieldClasses =
  "h-13 w-full rounded-lg border border-field-border bg-white px-4 text-sm text-ink transition-colors hover:border-brand/50 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand disabled:cursor-not-allowed disabled:opacity-50";

// Un champ accepte les mêmes réglages qu'un champ HTML normal.
type InputProps = InputHTMLAttributes<HTMLInputElement>;

// On garde les réglages envoyés par le parent (id, name, type...).
export default function Input({ className = "", ...props }: InputProps) {
  return <input {...props} className={`${fieldClasses} ${className}`} />;
}
