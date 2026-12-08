import TaskWizardShell from "@/components/features/task-wizard/TaskWizardShell";
import AttachmentsContent from "@/components/features/task-wizard/AttachmentsContent";

// Étape 2 du parcours de création de tâche.
export default function AttachmentsPage() {
  return (
    <TaskWizardShell
      title={"Faites parvenir des pièces\njointes nécessaires à votre\ncollaborateur"}
      steps={[
        { label: "Tâches", status: "done" },
        { label: "Pièces jointes", status: "active" },
        { label: "Compétences", status: "upcoming" },
        { label: "Tests", status: "upcoming" },
      ]}
    >
      <AttachmentsContent />
    </TaskWizardShell>
  );
}
