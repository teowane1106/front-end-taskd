"use client";

import Button from "@/components/ui/button";
import Icon from "@/components/ui/icon";
import type { TestQuestion } from "@/data/mock-delegation";
import DangerIconButton from "./DangerIconButton";

interface QuestionEditorProps {
  question: TestQuestion;
  onPromptChange: (value: string) => void;
  onAddAnswer: () => void;
  onToggle: (answerId: string) => void;
  onTextChange: (answerId: string, value: string) => void;
  onRemoveAnswer: (answerId: string) => void;
}

const fieldClass =
  "h-11 w-full rounded-md border border-field-border bg-white px-4 text-sm text-navy placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary";

// L'énoncé et les réponses de la question sélectionnée.
export default function QuestionEditor({
  question,
  onPromptChange,
  onAddAnswer,
  onToggle,
  onTextChange,
  onRemoveAnswer,
}: QuestionEditorProps) {
  return (
    <div className="rounded-lg bg-surface-muted p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="question-prompt">
          Mettez votre question
        </label>
        <input
          id="question-prompt"
          value={question.prompt}
          placeholder="Mettez votre question"
          onChange={(event) => onPromptChange(event.target.value)}
          className={fieldClass}
        />
        <Button variant="dark" onClick={onAddAnswer} className="shrink-0">
          <Icon name="plus" className="mr-2 h-4 w-4" />
          Option
        </Button>
      </div>

      <p className="mt-6 text-sm font-medium text-navy">Correct</p>
      <ul className="mt-3 space-y-3">
        {question.answers.length === 0 ? (
          <li className="text-sm text-muted">Ajoutez une option avec le bouton Option.</li>
        ) : (
          question.answers.map((answer) => (
            <li key={answer.id} className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={answer.correct}
                aria-label={`Marquer ${answer.placeholder} comme correcte`}
                onClick={() => onToggle(answer.id)}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                  answer.correct
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface-muted text-transparent"
                }`}
              >
                <Icon name="check" className="h-4 w-4" />
              </button>
              <label className="sr-only" htmlFor={answer.id}>
                {answer.placeholder}
              </label>
              <input
                id={answer.id}
                value={answer.text}
                placeholder={answer.placeholder}
                onChange={(event) => onTextChange(answer.id, event.target.value)}
                className={fieldClass}
              />
              <DangerIconButton
                label={`Supprimer ${answer.placeholder}`}
                onClick={() => onRemoveAnswer(answer.id)}
              />
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
