export interface StepItem {
  label: string;
  status: "done" | "active" | "upcoming";
}

// La barre d'étapes en haut des formulaires de création.
export default function Stepper({ steps }: { steps: StepItem[] }) {
  return (
    <ol className="flex flex-wrap gap-6 border-b border-[#dbe8ef] pb-2">
      {steps.map((step) => {
        // Les couleurs changent selon l'étape.
        const isActive = step.status === "active";
        const isDone = step.status === "done";
        const textClass = isActive
          ? "text-[#5fc7a6]"
          : isDone
            ? "text-success"
            : "text-[#c3ccd2]";
        const lineClass = isActive
          ? "border-[#5fc7a6]"
          : isDone
            ? "border-success"
            : "border-transparent";

        return (
          <li key={step.label} className="min-w-[120px]">
            <div className={`flex items-center gap-2 ${textClass}`}>
              {isDone ? (
                <span className="flex h-6 w-6 items-center justify-center rounded bg-success text-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-4 w-4"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>
              ) : isActive ? (
                <span className="flex h-6 w-6 items-center justify-center rounded bg-[#c6efe2] text-[#4aa789]">
                  <span className="h-2.5 w-2.5 rounded bg-[#5fc7a6]" />
                </span>
              ) : (
                <span className="h-6 w-6" />
              )}
              <span className="text-sm font-medium">{step.label}</span>
            </div>
            <span className={`mt-2 block h-[2px] border-b-2 ${lineClass}`} />
          </li>
        );
      })}
    </ol>
  );
}
