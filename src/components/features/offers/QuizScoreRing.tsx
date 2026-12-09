interface QuizScoreRingProps {
  value: number; // score du quiz entre 0 et 100
}

// L'anneau affiché à droite du profil : doré, avec une pointe bleue.
export default function QuizScoreRing({ value }: QuizScoreRingProps) {
  // On borne la valeur pour éviter un texte incohérent.
  const score = Math.min(100, Math.max(0, value));
  const radius = 78;
  const circumference = 2 * Math.PI * radius;

  // L'anneau reste décoratif : la maquette n'affiche pas d'arc proportionnel.
  const gold = circumference * 0.96;
  const blue = circumference * 0.04;

  return (
    <div
      className="relative flex h-44 w-44 shrink-0 items-center justify-center"
      role="img"
      aria-label={`Score du quiz : ${score} %`}
    >
      <svg viewBox="0 0 188 188" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle
          cx="94"
          cy="94"
          r={radius}
          className="fill-none stroke-surface-muted"
          strokeWidth="16"
        />
        <circle
          cx="94"
          cy="94"
          r={radius}
          className="fill-none stroke-gold"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${gold} ${circumference - gold}`}
        />
        <circle
          cx="94"
          cy="94"
          r={radius}
          className="fill-none stroke-primary"
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${blue} ${circumference - blue}`}
          strokeDashoffset={-gold}
        />
      </svg>

      <div className="absolute flex flex-col items-center" aria-hidden="true">
        <span className="text-3xl font-bold text-navy">{score}%</span>
        <span className="text-sm text-muted">quiz</span>
      </div>
    </div>
  );
}
