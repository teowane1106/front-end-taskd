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
  // Coordonnées affichées uniquement sur la fiche détaillée.
  email?: string;
  phone?: string;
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
    email: "jimhessanon@gmail.com",
    phone: "+229 61000000",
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

// Un avis laissé par un client après une tâche.
export interface MockApplicantReview {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number; // note sur 5
  date: string;
  comment: string;
}

// Une ligne du portfolio (expérience professionnelle ou formation).
export interface MockTimelineItem {
  id: string;
  title: string; // entreprise ou école
  subtitle: string; // poste ou diplôme
  period: string;
}

// Une statistique affichée sous le profil.
export interface MockApplicantStat {
  id: string;
  value: number;
  label: string;
  tone: "mint" | "cream" | "peach";
}

export const applicantStats: MockApplicantStat[] = [
  { id: "tasks", value: 45, label: "Tâches réalisées", tone: "mint" },
  { id: "recommendations", value: 45, label: "Recommandations", tone: "cream" },
  { id: "hours", value: 45, label: "Heures de travail", tone: "peach" },
];

export const applicantReviews: MockApplicantReview[] = [
  {
    id: "review-1",
    name: "GADO Renée",
    role: "Expert en cybersécurité",
    avatar: "/assets/portraits/avatar-woman-01.png",
    rating: 4,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat.",
  },
  {
    id: "review-2",
    name: "ADAMA Traoré",
    role: "DG de la banque TANGC",
    avatar: "/assets/portraits/avatar-man-01.png",
    rating: 5,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat.",
  },
  {
    id: "review-3",
    name: "AISSATOU Tama",
    role: "Assistante clientèle",
    avatar: "/assets/portraits/portrait-woman-02.png",
    rating: 4,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat.",
  },
  {
    id: "review-4",
    name: "ADAMA Traoré",
    role: "DG de la banque TANGC",
    avatar: "/assets/portraits/avatar-man-02.png",
    rating: 4,
    date: "Aujourd'hui, 09:27",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac augue ut adipiscing est magna turpis praesent volutpat volutpat.",
  },
];

export const applicantExperiences: MockTimelineItem[] = [
  {
    id: "experience-1",
    title: "JFRH Enterprise",
    subtitle: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: "experience-2",
    title: "JFRH Enterprise",
    subtitle: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: "experience-3",
    title: "JFRH Enterprise",
    subtitle: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
];

export const applicantFormations: MockTimelineItem[] = [
  {
    id: "formation-1",
    title: "École polytechnique d'Abomey-Calavi",
    subtitle: "Diplôme d'ingénieur informatique",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: "formation-2",
    title: "École secondaire Les Rois",
    subtitle: "Obtention du Baccalauréat",
    period: "Septembre 2017 - Aujourd'hui",
  },
  {
    id: "formation-3",
    title: "JFRH Enterprise",
    subtitle: "Expert en cybersécurité",
    period: "Septembre 2017 - Aujourd'hui",
  },
];
