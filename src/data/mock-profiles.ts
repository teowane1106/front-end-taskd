// Données de démonstration pour les profils et cartes de postulants.

export interface MockProfileOption {
  id: string;
  label: string;
}

export const profileOptions: MockProfileOption[] = [
  { id: "security", label: "Expert en sécurité informatique" },
  { id: "network", label: "Informaticien réseau" },
];

export interface MockApplicant {
  id: string;
  name: string;
  role: string;
  rating: string;
  reviews: string;
  description: string;
  score: number;
  avatar: string;
}

export const applicants: MockApplicant[] = [
  {
    id: "dasilva-elene",
    name: "DASILVA Elene",
    role: "Expert en cybersécurité",
    rating: "4.0",
    reviews: "(54 avis)",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet,",
    score: 65,
    avatar: "/assets/portraits/portrait-woman-02.png",
  },
  {
    id: "domingo-fulgence",
    name: "DOMINGO Fulgence",
    role: "Expert en cybersécurité",
    rating: "4.0",
    reviews: "(54 avis)",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet,",
    score: 45,
    avatar: "/assets/portraits/professional-man-portrait.png",
  },
  {
    id: "azifan-rose",
    name: "AZIFAN Rose",
    role: "Expert en cybersécurité",
    rating: "4.0",
    reviews: "(54 avis)",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet,",
    score: 15,
    avatar: "/assets/portraits/portrait-woman-01.png",
  },
  {
    id: "tako-bernice",
    name: "TAKO Bernice",
    role: "Expert en cybersécurité",
    rating: "4.0",
    reviews: "(54 avis)",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet,",
    score: 65,
    avatar: "/assets/portraits/portrait-woman-03.png",
  },
  {
    id: "hessanon-jim",
    name: "HESSANON Jim",
    role: "Expert en cybersécurité",
    rating: "4.0",
    reviews: "(54 avis)",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet,",
    score: 65,
    avatar: "/assets/portraits/avatar-man-04.png",
  },
  {
    id: "dasilva-elene-2",
    name: "DASILVA Elene",
    role: "Expert en cybersécurité",
    rating: "4.0",
    reviews: "(54 avis)",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet,",
    score: 65,
    avatar: "/assets/portraits/portrait-woman-02.png",
  },
];
