// Classes communes des champs du parcours : texte saisi et exemple de la maquette
// partagent la même teinte sombre, lisible sur fond blanc.
export const wizardFieldBaseClass =
  "w-full rounded-md px-4 text-title placeholder:text-title focus:outline-none focus:ring-2 focus:ring-primary/30";

// Champ principal au contour bleu (maquettes 8 et 2).
export const wizardPrimaryFieldClass =
  `${wizardFieldBaseClass} h-12 border border-primary text-sm`;

// Champ secondaire au contour gris (maquettes 8 et 2).
export const wizardSecondaryFieldClass =
  `${wizardFieldBaseClass} h-12 border border-line text-sm`;
