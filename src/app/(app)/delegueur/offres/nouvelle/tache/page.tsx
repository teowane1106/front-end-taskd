import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import TaskDetailsContent from "@/components/features/task-wizard/TaskDetailsContent";

// Étape 1 du parcours de création de tâche.
export default function TaskDetailsPage() {
  return (
    <TaskWizardShell
      title="Déchargez vous de vos tâches et confier les à des collaborateurs"
      steps={[
        { label: "Tâches", status: "active" },
        { label: "Pièces jointes", status: "upcoming" },
        { label: "Compétences", status: "upcoming" },
        { label: "Tests", status: "upcoming" },
      ]}
    >
      <TaskDetailsContent />
    </TaskWizardShell>
  );
}
