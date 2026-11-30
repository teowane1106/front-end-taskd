import type { Benefit } from "./homeContent";

const toneClasses = {
  brand: "bg-brand",
  success: "bg-success",
  sun: "bg-sun",
} as const;

export default function BenefitItem({ benefit }: { benefit: Benefit }) {
  return (
    <li className="flex gap-4">
      {/* Une pastille de couleur avec une coche. */}
      <span
        aria-hidden="true"
        className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white ${toneClasses[benefit.tone]}`}
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div>
        <h3 className="text-lg font-semibold text-ink">{benefit.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft/70">{benefit.description}</p>
      </div>
    </li>
  );
}
