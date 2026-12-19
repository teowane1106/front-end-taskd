import type { AuthFieldData } from "./authContent";

// Les six champs de la page d'inscription.
export const registerFields: AuthFieldData[] = [
  {
    id: "nom",
    name: "last_name",
    label: "Nom",
    type: "text",
    placeholder: "Entrez votre nom",
    autoComplete: "family-name",
    layout: "half",
  },
  {
    id: "first_name",
    name: "first_name",
    label: "Prénoms",
    type: "text",
    placeholder: "Entrez votre prénom",
    autoComplete: "given-name",
    layout: "half",
  },
  {
    id: "telephone",
    name: "phone_number",
    label: "Téléphone",
    type: "tel",
    placeholder: "Renseignez votre numéro de téléphone",
    autoComplete: "tel",
    layout: "full",
  },
  {
    id: "email",
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Renseignez votre adresse e-mail",
    autoComplete: "email",
    layout: "full",
  },
  {
    id: "profession",
    name: "profession",
    label: "Profession",
    type: "text",
    placeholder: "Quelle est votre profession ?",
    autoComplete: "organization-title",
    layout: "full",
  },
  {
    id: "mot-de-passe",
    name: "password",
    label: "Mot de passe",
    type: "password",
    placeholder: "Renseignez votre mot de passe",
    autoComplete: "new-password",
    layout: "full",
  },
  
];
