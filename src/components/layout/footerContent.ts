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

// Les colonnes de liens du pied de page. Les partenaires sont à part.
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
      { label: "Informations supplémentaires", href: "/offres" },
      { label: "Devis d'echange", href: "/cgu" },
    ],
  },
];

// Les noms des partenaires affichés en bas de page.
export const footerPartners = ["MTN", "Google", "Alibaba", "Amazone"];
