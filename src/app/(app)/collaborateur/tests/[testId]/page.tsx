import AuthPageShell from "@/components/layout/AuthPageShell";
import QuizQuestionContent from "@/components/features/quiz/QuizQuestionContent";

export const instant = false;

// Question de quiz.
export default async function QuizQuestionPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  void testId;

  return (
    <AuthPageShell activeLabel="Mes tests" variant="quiz">
      <QuizQuestionContent />
    </AuthPageShell>
  );
}
