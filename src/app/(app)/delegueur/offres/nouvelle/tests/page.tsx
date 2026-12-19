import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import TestsContent from "@/components/features/task-wizard/TestsContent";
import { wizardSteps, wizardTitles } from "@/components/features/task-wizard/wizardSteps";

// Étape 4 du parcours de création de tâche.
export default function TestsPage() {
  return (
    <TaskWizardShell title={wizardTitles.tests} steps={wizardSteps("Tests")}>
      <TestsContent />
    </TaskWizardShell>
  );
}
