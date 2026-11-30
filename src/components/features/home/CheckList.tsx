import { checklistItems } from "./homeContent";

// Une coche et un texte pour chaque ligne.
export default function CheckList() {
  return (
    <ul className="mt-8 space-y-5">
      {checklistItems.map((item) => (
        <li key={item.id} className="flex items-start gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="mt-0.5 h-5 w-5 shrink-0 text-success"
          >
            <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm leading-relaxed text-ink-soft/80 sm:text-base">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
