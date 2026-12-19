"use client";

import { useState } from "react";
import {
  initialTestQuestions,
  type TestQuestion,
} from "@/data/mock-delegation";

function renumber(questions: TestQuestion[]): TestQuestion[] {
  return questions.map((question, index) => ({
    ...question,
    label: `Question ${index + 1}`,
  }));
}

function replaceActive(
  questions: TestQuestion[],
  activeId: string,
  next: (question: TestQuestion) => TestQuestion,
) {
  return questions.map((question) => (question.id === activeId ? next(question) : question));
}

// Tout l'état du test vit ici. Le composant n'a plus qu'à afficher.
export function useTestDraft() {
  const [questions, setQuestions] = useState(initialTestQuestions);
  const [activeId, setActiveId] = useState(initialTestQuestions[0].id);

  const active = questions.find((question) => question.id === activeId);

  function addQuestion() {
    const id = crypto.randomUUID();
    setQuestions((current) => renumber([...current, { id, label: "", prompt: "", answers: [] }]));
    setActiveId(id);
  }

  function removeQuestion(id: string) {
    const remaining = questions.filter((question) => question.id !== id);
    setQuestions(renumber(remaining));
    if (activeId === id) setActiveId(remaining[0]?.id ?? "");
  }

  function changePrompt(prompt: string) {
    setQuestions((current) =>
      replaceActive(current, activeId, (question) => ({ ...question, prompt })),
    );
  }

  function addAnswer() {
    setQuestions((current) =>
      replaceActive(current, activeId, (question) => ({
        ...question,
        answers: [
          ...question.answers,
          {
            id: crypto.randomUUID(),
            placeholder: `Reponse ${question.answers.length + 1}`,
            text: "",
            correct: false,
          },
        ],
      })),
    );
  }

  function toggleAnswer(answerId: string) {
    setQuestions((current) =>
      replaceActive(current, activeId, (question) => ({
        ...question,
        answers: question.answers.map((answer) =>
          answer.id === answerId ? { ...answer, correct: !answer.correct } : answer,
        ),
      })),
    );
  }

  function changeAnswer(answerId: string, text: string) {
    setQuestions((current) =>
      replaceActive(current, activeId, (question) => ({
        ...question,
        answers: question.answers.map((answer) =>
          answer.id === answerId ? { ...answer, text } : answer,
        ),
      })),
    );
  }

  function removeAnswer(answerId: string) {
    setQuestions((current) =>
      replaceActive(current, activeId, (question) => ({
        ...question,
        answers: question.answers.filter((answer) => answer.id !== answerId),
      })),
    );
  }

  return {
    questions,
    activeId,
    active,
    setActiveId,
    addQuestion,
    removeQuestion,
    changePrompt,
    addAnswer,
    toggleAnswer,
    changeAnswer,
    removeAnswer,
  };
}
