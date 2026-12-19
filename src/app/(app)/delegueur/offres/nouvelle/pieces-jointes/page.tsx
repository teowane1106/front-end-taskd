import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import AttachmentsContent from "@/components/features/task-wizard/AttachmentsContent";
import { wizardSteps, wizardTitles } from "@/components/features/task-wizard/wizardSteps";

// Étape 2 du parcours de création de tâche.
export default function AttachmentsPage() {
  return (
    <TaskWizardShell title={wizardTitles.attachments} steps={wizardSteps("Pièces jointes")}>
      <AttachmentsContent />
    </TaskWizardShell>
  );
}
