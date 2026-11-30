import type { AuthFieldData } from "./authContent";

// Les deux champs de la page de connexion.
export const loginFields: AuthFieldData[] = [
  {
    id: "identifiant",
    name: "identifiant",
    label: "Nom d'utilisateur ou email",
    type: "text",
    placeholder: "votre e-mail ou pseudonyme",
    autoComplete: "username",
    layout: "full",
  },
  {
    id: "mot-de-passe",
    name: "motDePasse",
    label: "Mot de passe",
    type: "password",
    placeholder: "votre mot de passe",
    autoComplete: "current-password",
    layout: "full",
  },
];
