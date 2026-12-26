// Classes communes des champs et cartes de la page « Créer votre CV ».
// Le texte saisi et les exemples de la maquette partagent la même teinte (#292929).

export const cvLabelClass = "mb-2 block text-base font-bold text-navy";

export const cvFieldClass =
  "w-full rounded-button border border-line bg-surface px-4 text-sm font-medium text-title placeholder:text-title focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60";

export const cvSelectClass =
  "w-full rounded-button border border-line bg-surface px-3 text-sm font-medium text-title focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-60";

export const cvSectionClass = "rounded-cv-card bg-surface p-6 sm:p-10 lg:p-14";

export const cvSectionTitleClass = "text-2xl font-extrabold text-title";

export const cvFrameClass = "rounded-button border border-line p-5 sm:p-6";

export const cvAddButtonClass =
  "inline-flex h-11 items-center justify-center rounded-button border border-primary px-6 text-base font-medium text-primary transition-colors hover:bg-surface-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60";

export const cvRemoveButtonClass =
  "mt-3 text-sm text-danger underline transition-colors hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:cursor-not-allowed disabled:opacity-60";

export const cvSaveButtonClass =
  "inline-flex h-12 w-full items-center justify-center rounded-button bg-primary px-6 text-lg font-medium text-white transition-colors hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 sm:w-64";
