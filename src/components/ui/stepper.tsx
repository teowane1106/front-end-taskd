import Icon from "@/components/ui/icon";

export interface StepItem {
  label: string;
  status: "done" | "active" | "upcoming";
}

function StepMark({ status }: { status: StepItem["status"] }) {
  if (status === "done") {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded bg-mint text-white">
        <Icon name="check" className="h-4 w-4" />
      </span>
    );
  }

  if (status === "active") {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded bg-mint-pale">
        <span className="h-2.5 w-2.5 rounded-sm bg-mint" />
      </span>
    );
  }

  return <span className="h-6 w-6" aria-hidden="true" />;
}

// La barre d'étapes en haut des formulaires de création.
export default function Stepper({ steps }: { steps: StepItem[] }) {
  return (
    <ol className="flex flex-wrap gap-x-8 gap-y-4">
      {steps.map((step) => {
        const isUpcoming = step.status === "upcoming";
        return (
          <li key={step.label} className="min-w-32" aria-current={step.status === "active" ? "step" : undefined}>
            <div
              className={`flex items-center gap-2 text-sm font-medium ${
                isUpcoming ? "text-step-idle" : "text-mint"
              }`}
            >
              <StepMark status={step.status} />
              <span>{step.label}</span>
            </div>
            <span className={`mt-2 block h-0.5 ${isUpcoming ? "bg-transparent" : "bg-mint"}`} />
          </li>
        );
      })}
    </ol>
  );
}
