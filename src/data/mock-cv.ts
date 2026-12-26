// Données de démonstration du formulaire « Créer votre CV » (maquette 26).
// Typées et isolées pour être remplacées facilement par un appel API.

export interface CvSelectOption {
  value: string;
  label: string;
}

export interface CvDateRange {
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
}

export interface ExperienceDraft extends CvDateRange {
  id: string;
  name: string;
  activity: string;
}

export interface SkillDraft {
  id: string;
  name: string;
  function: string;
}

export const cvMonths: CvSelectOption[] = [
  { value: "01", label: "Janvier" },
  { value: "02", label: "Février" },
  { value: "03", label: "Mars" },
  { value: "04", label: "Avril" },
  { value: "05", label: "Mai" },
  { value: "06", label: "Juin" },
  { value: "07", label: "Juillet" },
  { value: "08", label: "Août" },
  { value: "09", label: "Septembre" },
  { value: "10", label: "Octobre" },
  { value: "11", label: "Novembre" },
  { value: "12", label: "Décembre" },
];

export const cvYears: CvSelectOption[] = [
  { value: "2020", label: "2020" },
  { value: "2021", label: "2021" },
  { value: "2022", label: "2022" },
  { value: "2023", label: "2023" },
  { value: "2024", label: "2024" },
  { value: "2025", label: "2025" },
  { value: "2026", label: "2026" },
];

// Textes de la maquette utilisés comme vrais placeholders (champs vides).
export const cvPlaceholders = {
  function: "Entrer votre fonction",
  experienceName: "Conception de site web",
  activity: "Conception de site web",
  skillName: "Conception de site web",
  skillFunction: "Conception de site web",
  biography:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat. Amet, id eget aenean viverra a pulvinar. Eu varius sed ut libero ut bibendum. Posuere non auctor scelerisque donec cursus turpis in gravida.",
};

// Valeurs réellement affichées par les 4 selects de la maquette.
const cvDefaultDateRange: CvDateRange = {
  startMonth: "12",
  startYear: "2022",
  endMonth: "11",
  endYear: "2023",
};

// Identifiants stables côté serveur et côté client (pas d'écart hydratation).
let experienceSequence = 0;
let skillSequence = 0;

export function createEmptyExperience(): ExperienceDraft {
  experienceSequence += 1;
  return { id: `experience-${experienceSequence}`, name: "", activity: "", ...cvDefaultDateRange };
}

export function createEmptySkill(): SkillDraft {
  skillSequence += 1;
  return { id: `skill-${skillSequence}`, name: "", function: "" };
}

// Conversion en date ISO pour de futurs appels à POST /cv/experiences.
export function toIsoDate(month: string, year: string): string {
  return `${year}-${month}-01`;
}
