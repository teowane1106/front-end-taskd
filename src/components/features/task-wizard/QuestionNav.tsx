"use client";

import Icon from "@/components/ui/icon";
import type { TestQuestion } from "@/data/mock-delegation";

interface QuestionNavProps {
  questions: TestQuestion[];
  activeId: string;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
}

// La colonne de gauche : une question active, les autres en attente.
export default function QuestionNav({
  questions,
  activeId,
  onSelect,
  onRemove,
}: QuestionNavProps) {
  return (
    <nav aria-label="Questions du test" className="max-h-96 overflow-y-auto rounded-lg bg-surface-muted p-2">
      <ul>
        {questions.map((question) => {
          const isActive = question.id === activeId;
          return (
            <li key={question.id}>
              <div className={`flex items-center rounded-md ${isActive ? "bg-white" : ""}`}>
                <span className={`ml-1 h-8 w-1 rounded ${isActive ? "bg-primary" : "bg-transparent"}`} />
                <button
                  type="button"
                  onClick={() => onSelect(question.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`flex-1 px-3 py-3 text-left text-sm ${
                    isActive ? "font-medium text-primary" : "text-navy hover:text-primary"
                  }`}
                >
                  {question.label}
                </button>
                {isActive ? (
                  <button
                    type="button"
                    aria-label={`Supprimer ${question.label}`}
                    onClick={() => onRemove(question.id)}
                    className="mr-2 text-navy hover:text-danger"
                  >
                    <Icon name="close" className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
