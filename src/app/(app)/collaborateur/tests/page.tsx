import AuthPageShell from "@/components/layout/AuthPageShell";
import QuizIntroContent from "@/components/features/quiz/QuizIntroContent";

// Page de tests : on affiche l'introduction comme point d'entrée.
export default function CollaborateurTestsPage() {
  return (
    <AuthPageShell activeLabel="Mes tests" variant="quiz" background="white">
      <QuizIntroContent />
    </AuthPageShell>
  );
}
