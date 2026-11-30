// Les liens affichés en bas de page, rangés par colonne.
export interface FooterLink {
  label: string;
  href: string;
}

// La forme d'une colonne de liens.
export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

// Les trois colonnes de liens du pied de page.
export const footerColumns: FooterColumn[] = [
  {
    id: "about",
    title: "A propos",
    links: [
      { label: "Qui sommes nous", href: "/a-propos" },
      { label: "Ce que nous proposons", href: "/fonctionnement" },
      { label: "Fonctionnement", href: "/fonctionnement" },
      { label: "Nouveauté", href: "/offres" },
    ],
  },
  {
    id: "terms",
    title: "Termes",
    links: [
      { label: "Confidentialité et sécurité", href: "/confidentialite" },
      { label: "Conditions d'utilisations", href: "/cgu" },
      { label: "Devis d'echange", href: "/cgu" },
    ],
  },
  {
    id: "more",
    title: "Informations supplémentaires",
    links: [{ label: "Trouver une tâche", href: "/offres" }],
  },
];

// Les noms des partenaires affichés en bas de page.
export const footerPartners = ["MTN", "Google", "Alibaba", "Amazone"];
