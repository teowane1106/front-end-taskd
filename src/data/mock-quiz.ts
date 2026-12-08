// Données de démonstration pour le quiz.

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  selected: string;
}

export const quizQuestion: QuizQuestion = {
  id: "q9",
  prompt:
    "Quel est le terme de réseautage utilisé à la fois pour désigner les répéteurs multiports et un dispositif au centre d'un réseau à topologie en étoile ?",
  options: [
    { id: "bridge", label: "Pont" },
    { id: "port", label: "Port" },
    { id: "hub", label: "Concentrateur" },
  ],
  selected: "port",
};
