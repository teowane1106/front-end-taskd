import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import SkillsContent from "@/components/features/task-wizard/SkillsContent";
import { wizardSteps, wizardTitles } from "@/components/features/task-wizard/wizardSteps";

// Étape 3 du parcours de création de tâche.
export default function SkillsPage() {
  return (
    <TaskWizardShell title={wizardTitles.skills} steps={wizardSteps("Compétences")}>
      <SkillsContent />
    </TaskWizardShell>
  );
}
