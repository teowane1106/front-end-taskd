interface ScoreRingProps {
  value: number;
}

// Le petit cercle de score affiché sur les cartes de postulants.
export default function ScoreRing({ value }: ScoreRingProps) {
  const color = value >= 60 ? "#58b95a" : value >= 40 ? "#f39a1d" : "#ff5a4e";
  return (
    <div
      className="flex h-14 w-14 items-center justify-center rounded-full text-sm font-semibold"
      style={{
        background: `conic-gradient(${color} ${value * 3.6}deg, #e8edf1 0deg)`,
        color,
      }}
      aria-label={`Score ${value}`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
        {value}
      </span>
    </div>
  );
}
