export interface StepItem {
  label: string;
  status: "done" | "active" | "upcoming";
}

interface StepperProps {
  steps: StepItem[];
}

// La barre d'étapes des maquettes 2 et 6 : un libellé et un soulignement par étape.
export default function Stepper({ steps }: StepperProps) {
  return (
    <ol className="flex flex-wrap gap-x-8 gap-y-5 sm:gap-x-12">
      {steps.map((step) => {
        // Une étape à venir est grise ; les deux autres sont vertes.
        const isUpcoming = step.status === "upcoming";
        return (
          <li
            key={step.label}
            aria-current={step.status === "active" ? "step" : undefined}
            className="flex flex-col"
          >
            <span
              className={`text-base font-semibold sm:text-lg ${
                isUpcoming ? "text-step-future" : "text-step-done"
              }`}
            >
              {step.label}
            </span>
            {/* Le soulignement occupe exactement la largeur du libellé. */}
            <span className={`mt-1 h-0.5 w-full ${isUpcoming ? "bg-step-line" : "bg-success"}`} />
          </li>
        );
      })}
    </ol>
  );
}
