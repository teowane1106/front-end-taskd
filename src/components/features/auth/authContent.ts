// Les sortes de champs que l'on peut afficher.
export type AuthFieldType = "text" | "email" | "tel" | "password" ;

// La description d'un champ de formulaire.
export interface AuthFieldData {
  id: string;
  name: string;
  label: string;
  type: AuthFieldType;
  placeholder: string;
  autoComplete: string;
  // "half" = deux champs côte à côte, "full" = toute la largeur.
  layout: "half" | "full";
}
