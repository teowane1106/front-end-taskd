import Button from "@/components/ui/button";

interface WizardActionsProps {
  previousHref?: string;
  nextHref: string;
  nextLabel?: string;
  align?: "start" | "end" | "center";
  // Largeur des boutons : la maquette 6 les étale sur toute la colonne.
  buttonClassName?: string;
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
  buttonClassName = "",
}: WizardActionsProps) {
  return (
    <div className={`flex flex-wrap gap-4 pt-2 ${alignClass[align]}`}>
      {previousHref ? (
        <Button href={previousHref} variant="outlineBlue" size="lg" className={buttonClassName}>
          Précédent
        </Button>
      ) : null}
      <Button href={nextHref} variant="primary" size="lg" className={buttonClassName}>
        {nextLabel}
      </Button>
    </div>
  );
}
