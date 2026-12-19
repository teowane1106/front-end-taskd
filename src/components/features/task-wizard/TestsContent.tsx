"use client";

import Button from "@/components/ui/button";
import Icon from "@/components/ui/icon";
import QuestionEditor from "./QuestionEditor";
import QuestionNav from "./QuestionNav";
import { useTestDraft } from "./useTestDraft";
import WizardActions from "./WizardActions";

// Étape 4 : rédiger les questions du test, puis terminer.
export default function TestsContent() {
  const draft = useTestDraft();

  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <Button variant="outlineBlue" onClick={draft.addQuestion}>
          <Icon name="plus" className="mr-2 h-4 w-4" />
          Ajouter une Question
        </Button>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-56 lg:shrink-0">
          <QuestionNav
            questions={draft.questions}
            activeId={draft.activeId}
            onSelect={draft.setActiveId}
            onRemove={draft.removeQuestion}
          />
        </div>
        <div className="min-w-0 flex-1">
          {draft.active ? (
            <QuestionEditor
              question={draft.active}
              onPromptChange={draft.changePrompt}
              onAddAnswer={draft.addAnswer}
              onToggle={draft.toggleAnswer}
              onTextChange={draft.changeAnswer}
              onRemoveAnswer={draft.removeAnswer}
            />
          ) : (
            <p className="rounded-lg bg-surface-muted p-6 text-sm text-muted">
              Ajoutez une question pour commencer le test.
            </p>
          )}
        </div>
      </div>

      <WizardActions
        nextHref="/delegueur/offres/nouvelle/confirmation"
        nextLabel="Terminer"
        align="center"
      />
    </div>
  );
}
