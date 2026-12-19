// Données d'exemple du parcours « déléguer une tâche ».
// Plus tard, ce fichier pourra être remplacé par une réponse d'API.

export interface AttachmentItem {
  id: string;
  name: string;
  size: string;
  image: string;
  // Classe Tailwind de largeur : on évite un style inline.
  progressClass: "w-3/4" | "w-4/5" | "w-11/12" | "w-full";
}

export interface TestAnswer {
  id: string;
  placeholder: string;
  text: string;
  correct: boolean;
}

export interface TestQuestion {
  id: string;
  label: string;
  prompt: string;
  answers: TestAnswer[];
}

export const initialAttachments: AttachmentItem[] = [
  {
    id: "file-1",
    name: "Container de contenu.jpg",
    size: "30 mo",
    image: "/assets/photos/food-bowl-photo.png",
    progressClass: "w-3/4",
  },
  {
    id: "file-2",
    name: "Container de contenu.jpg",
    size: "30 mo",
    image: "/assets/photos/pancakes-food-photo.png",
    progressClass: "w-4/5",
  },
  {
    id: "file-3",
    name: "Container de contenu.jpg",
    size: "30 mo",
    image: "/assets/photos/ice-cream-photo.png",
    progressClass: "w-11/12",
  },
];

export const initialSkills = ["Web Design", "UX/UI Design"];

export const skillSuggestions = [
  "Web Design",
  "Java",
  "Marketing",
  "DevOps",
  "Arduino",
  "IA",
  "Developpement mobile",
] as const;

export const skillLevels = ["Expert"] as const;

export const budgetCurrencies = ["XOF"] as const;

// La maquette affiche cette plage, différente des montants saisis.
export const budgetRangeLabel = "XOF 15000 - 25000";

export const initialTestQuestions: TestQuestion[] = [
  {
    id: "q1",
    label: "Question 1",
    prompt: "",
    answers: [
      { id: "q1-a1", placeholder: "Reponse 1", text: "", correct: false },
      { id: "q1-a2", placeholder: "Reponse 2", text: "", correct: true },
      { id: "q1-a3", placeholder: "Reponse 3", text: "", correct: false },
      { id: "q1-a4", placeholder: "Reponse 4", text: "", correct: true },
    ],
  },
  { id: "q2", label: "Question 2", prompt: "", answers: [] },
  { id: "q3", label: "Question 3", prompt: "", answers: [] },
];
