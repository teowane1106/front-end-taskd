// Tous les textes et les images de la page d'accueil sont rangés ici.

// La forme d'un avantage.
export interface Benefit {
  id: string;
  title: string;
  description: string;
  tone: "brand" | "success" | "sun";
}

// La forme d'une ligne de la liste de vérification.
export interface ChecklistItem {
  id: string;
  label: string;
}

// La forme d'un partenaire.
export interface Partner {
  id: string;
  name: string;
  logo: string;
}

// La forme d'un avis d'utilisateur.
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

// Le texte répété dans les descriptions.
const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet.";

// Les trois avantages affichés avec une pastille colorée.
export const benefits: Benefit[] = [
  { id: "quality", title: "Qualité de travail", description: lorem, tone: "brand" },
  { id: "time", title: "Optimiser vos tâches", description: lorem, tone: "success" },
  { id: "secure", title: "Transaction sécurisée", description: lorem, tone: "sun" },
];

// Les quatre lignes cochées de la page.
export const checklistItems: ChecklistItem[] = [
  { id: "find", label: "Trouvez des collaborateurs facilement" },
  {
    id: "experience",
    label: "Gagnez en expérience et en réflexe sur les tâches qui vous sont confiées",
  },
  { id: "productive", label: "Restez productif" },
  {
    id: "finance",
    label: "Économisez votre énergie et gagnez en finance comme vous voulez",
  },
];

// Les cinq logos en bas de la bannière.
export const partners: Partner[] = [
  { id: "semcity", name: "SEM CITY", logo: "/images/partner-semcity.png" },
  { id: "google", name: "Google", logo: "/images/partner-google.png" },
  { id: "amazon", name: "Amazon", logo: "/images/partner-amazon.png" },
  { id: "mtn", name: "MTN", logo: "/images/partner-mtn.png" },
  { id: "alibaba", name: "Alibaba", logo: "/images/partner-alibaba.png" },
];

// Les deux avis d'utilisateurs.
export const testimonials: Testimonial[] = [
  {
    id: "marc",
    name: "Marc Tayson",
    role: "Ingénieur en informatique",
    quote:
      "Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez.",
    avatar: "/images/testimonial-marc.jpg",
  },
  {
    id: "ella",
    name: "Ella TOKO",
    role: "Gestionnaire d'entreprises",
    quote:
      "Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez.",
    avatar: "/images/testimonial-ella.jpg",
  },
];
