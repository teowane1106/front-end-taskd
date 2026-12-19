import Button from "@/components/ui/button";

interface WizardActionsProps {
  previousHref?: string;
  nextHref: string;
  nextLabel?: string;
  align?: "start" | "end" | "center";
}

const alignClass = {
  start: "justify-start",
  end: "justify-end",
  center: "justify-center",
} as const;

// Les boutons Précédent / Suivant, réutilisés à chaque étape.
export default function WizardActions({
  previousHref,
  nextHref,
  nextLabel = "Suivant",
  align = "end",
}: WizardActionsProps) {
  return (
    <div className={`flex flex-wrap gap-4 pt-2 ${alignClass[align]}`}>
      {previousHref ? (
        <Button href={previousHref} variant="outlineBlue" size="lg">
          Précédent
        </Button>
      ) : null}
      <Button href={nextHref} variant="primary" size="lg">
        {nextLabel}
      </Button>
    </div>
  );
}
