import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import TaskDetailsContent from "@/components/features/task-wizard/TaskDetailsContent";
import { wizardSteps, wizardTitles } from "@/components/features/task-wizard/wizardSteps";

// Étape 1 du parcours de création de tâche.
export default function TaskDetailsPage() {
  return (
    <TaskWizardShell title={wizardTitles.task} steps={wizardSteps("Tâches")}>
      <TaskDetailsContent />
    </TaskWizardShell>
  );
}
