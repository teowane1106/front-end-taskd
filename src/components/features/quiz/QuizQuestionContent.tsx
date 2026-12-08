"use client";

import Link from "next/link";
import { useState } from "react";
import { quizQuestion } from "@/data/mock-quiz";

// Le contenu de la question du quiz.
export default function QuizQuestionContent() {
  const [selected, setSelected] = useState(quizQuestion.selected);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
      <div className="flex items-start justify-between gap-4">
        <p className="text-lg text-navy">
          Quiz <span className="font-bold">9/15</span>
        </p>
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-primary text-sm font-bold text-navy">
          9
        </div>
      </div>

      <p className="mt-8 max-w-4xl text-xl font-semibold leading-9 text-navy sm:text-2xl">
        {quizQuestion.prompt}
      </p>

      <div className="mt-8 space-y-4">
        {quizQuestion.options.map((option) => {
          const isSelected = selected === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option.id)}
              className="flex w-full items-center gap-4 rounded-md border border-field-border px-4 py-4 text-left text-lg text-navy hover:border-primary"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-md ${
                  isSelected ? "bg-primary text-white" : "bg-[#f0f2f4] text-transparent"
                }`}
              >
                ✓
              </span>
              {option.label}
            </button>
          );
        })}
      </div>

      <Link
        href="/collaborateur/tests/test-1/score"
        className="mt-10 inline-flex rounded-md bg-primary px-10 py-3 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Suivant
      </Link>
    </div>
  );
}
