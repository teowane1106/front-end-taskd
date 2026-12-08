import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import SkillsContent from "@/components/features/task-wizard/SkillsContent";

// Étape 3 du parcours de création de tâche.
export default function SkillsPage() {
  return (
    <TaskWizardShell
      title={"Trouvez le bon collaborateur\nqu’il vous faut !"}
      steps={[
        { label: "Tâches", status: "done" },
        { label: "Pièces jointes", status: "done" },
        { label: "Compétences", status: "active" },
        { label: "Tests", status: "upcoming" },
      ]}
    >
      <SkillsContent />
    </TaskWizardShell>
  );
}
