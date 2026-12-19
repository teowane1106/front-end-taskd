import type { StepItem } from "@/components/ui/stepper";

const labels = ["Tâches", "Pièces jointes", "Compétences", "Tests"] as const;

export type WizardStepLabel = (typeof labels)[number];

export const wizardTitles = {
  task: "Déchargez vous de vos tâches et confier les à des collaborateurs",
  // La maquette 6 coupe après « pièces » et écrit « nécéssaires ».
  attachments: "Faites parvenir des pièces\njointes nécéssaires à votre collaborateur",
  skills: "Trouvez le bon collaborateur\nqu’il vous faut !",
  tests:
    "Jauger le niveau de vos futurs\ncollaborateurs pour faire le bon\nchoix !",
} as const;

// Une seule fonction décrit les 4 étapes : done, active, puis upcoming.
export function wizardSteps(active: WizardStepLabel): StepItem[] {
  const index = labels.indexOf(active);
  return labels.map((label, position) => ({
    label,
    status: position < index ? "done" : position === index ? "active" : "upcoming",
  }));
}
