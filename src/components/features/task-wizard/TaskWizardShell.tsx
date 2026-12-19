import PublicPageShell from "@/components/layout/PublicPageShell";
import Stepper, { type StepItem } from "@/components/ui/stepper";

interface TaskWizardShellProps {
  title: string;
  steps: StepItem[];
  children: React.ReactNode;
}

// Le cadre commun des étapes 2 et 6 : fond gris, titre, barre d'étapes.
export default function TaskWizardShell({ title, steps, children }: TaskWizardShellProps) {
  return (
    <PublicPageShell active="Déléguer une tâche" canvas>
      <div className="space-y-8">
        {/* whitespace-pre-line : les \n du titre donnent de vraies lignes. */}
        <h1 className="max-w-4xl whitespace-pre-line text-2xl font-extrabold leading-tight text-title sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <Stepper steps={steps} />
        {/* La maquette ne montre pas de carte blanche : le contenu est posé sur le fond. */}
        <section>{children}</section>
      </div>
    </PublicPageShell>
  );
}
