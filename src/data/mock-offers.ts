// Données de démonstration pour les offres.

export interface MockOffer {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  budget: string;
  deadline: string;
  availableTasks?: string;
  author?: string;
}

export const mockOffers: MockOffer[] = [
  {
    id: "offer-1",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    image: "/assets/photos/purple-laptop-photo.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    availableTasks: "03",
  },
  {
    id: "offer-2",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    // Placeholder: creative-light-bulbs-photo.png absent de public/assets/images.
    image: "/assets/photos/purple-laptop-photo.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    availableTasks: "03",
  },
  {
    id: "offer-3",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    image: "/assets/photos/hands-typing-keyboard.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    availableTasks: "03",
  },
  {
    id: "offer-4",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    image: "/assets/photos/blue-technology-keyboard.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    availableTasks: "03",
  },
];

export const discoveryOffers: MockOffer[] = [
  {
    id: "disc-1",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    image: "/assets/photos/purple-laptop-photo.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    author: "15 Janvier 2023",
  },
  {
    id: "disc-2",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    image: "/assets/photos/purple-laptop-photo.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    author: "15 Janvier 2023",
  },
  {
    id: "disc-3",
    title: "Conception de site web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet. Ipsum dolor sit amet, consectetur adipiscing elit. A",
    image: "/assets/photos/purple-laptop-photo.png",
    tags: ["Web Design", "Java", "Marketing", "DevOps", "Developpement mobile"],
    budget: "XOF 30000 - 60000",
    deadline: "15 Janvier 2023",
    author: "15 Janvier 2023",
  },
];
