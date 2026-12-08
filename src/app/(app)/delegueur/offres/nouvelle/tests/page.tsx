import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import TestsContent from "@/components/features/task-wizard/TestsContent";

// Étape 4 du parcours de création de tâche.
export default function TestsPage() {
  return (
    <TaskWizardShell
      title={"Jauger le niveau de vos futurs\ncollaborateurs pour faire le bon\nchoix !"}
      steps={[
        { label: "Tâches", status: "done" },
        { label: "Pièces jointes", status: "done" },
        { label: "Compétences", status: "done" },
        { label: "Tests", status: "active" },
      ]}
    >
      <TestsContent />
    </TaskWizardShell>
  );
}
