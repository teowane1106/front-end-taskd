import AuthPageShell from "@/components/layout/AuthPageShell";
import QuizResultContent from "@/components/features/quiz/QuizResultContent";

export const instant = false;

// Résultat de quiz.
export default async function QuizResultPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  void testId;

  return (
    <AuthPageShell activeLabel="Mes tests" variant="quiz" background="white">
      <QuizResultContent />
    </AuthPageShell>
  );
}
