import PublicPageShell from "@/components/layout/PublicPageShell";
import Stepper, { type StepItem } from "@/components/ui/stepper";

interface TaskWizardShellProps {
  title: string;
  steps: StepItem[];
  children: React.ReactNode;
}

// Le cadre commun des étapes de création de tâche.
export default function TaskWizardShell({ title, steps, children }: TaskWizardShellProps) {
  return (
    <PublicPageShell active="Déléguer une tâche" canvas>
      <div className="space-y-8">
        {/* whitespace-pre-line : les \n du titre deviennent de vrais retours à la ligne. */}
        <h1 className="max-w-3xl whitespace-pre-line text-3xl font-bold leading-tight text-navy sm:text-4xl">
          {title}
        </h1>
        <Stepper steps={steps} />
        <section className="rounded-card bg-white p-4 shadow-sm sm:p-8 lg:p-10">{children}</section>
      </div>
    </PublicPageShell>
  );
}
