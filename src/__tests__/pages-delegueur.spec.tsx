import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { applicants } from "@/data/mock-profiles";
import AppDelegueurHistoriquePage from "@/app/(app)/delegueur/historique/page";
import AppDelegueurOffresOfferidCandidatsCandidateidPage from "@/app/(app)/delegueur/offres/[offerId]/candidats/[candidateId]/page";
import AppDelegueurOffresOfferidPage from "@/app/(app)/delegueur/offres/[offerId]/page";
import AppDelegueurOffresNouvelleCompetencesPage from "@/app/(app)/delegueur/offres/nouvelle/competences/page";
import AppDelegueurOffresNouvelleConfirmationPage from "@/app/(app)/delegueur/offres/nouvelle/confirmation/page";
import AppDelegueurOffresNouvellePage from "@/app/(app)/delegueur/offres/nouvelle/page";
import AppDelegueurOffresNouvellePiecesJointesPage from "@/app/(app)/delegueur/offres/nouvelle/pieces-jointes/page";
import AppDelegueurOffresNouvelleTachePage from "@/app/(app)/delegueur/offres/nouvelle/tache/page";
import AppDelegueurOffresNouvelleTestsPage from "@/app/(app)/delegueur/offres/nouvelle/tests/page";
import AppDelegueurOffresPage from "@/app/(app)/delegueur/offres/page";
import AppDelegueurSuiviPage from "@/app/(app)/delegueur/suivi/page";
import AppDelegueurTrouverPostulantPage from "@/app/(app)/delegueur/trouver-postulant/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("TECH-05 AppDelegueurHistoriquePage", () => {
  it("Given the delegueur/historique route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurHistoriquePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Historique (délégueur)" })[0]).toBeInTheDocument();
  });
});

describe("US-09 AppDelegueurOffresOfferidCandidatsCandidateidPage", () => {
  it("Given the delegueur/offres/[offerId]/candidats/[candidateId] route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresOfferidCandidatsCandidateidPage({ params: Promise.resolve({ offerId: "offer-1", candidateId: applicants[0].id }) });

    render(page);

    expect(screen.getAllByRole("heading", { name: "DASILVA Elene" })[0]).toBeInTheDocument();
  });
});

describe("US-06 AppDelegueurOffresOfferidPage", () => {
  it("Given the delegueur/offres/[offerId] route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresOfferidPage({ params: Promise.resolve({ offerId: "offer-1" }) });

    render(page);

    expect(screen.getAllByRole("heading", { name: "Détail de l’offre" })[0]).toBeInTheDocument();
  });
});

describe("US-07 AppDelegueurOffresNouvelleCompetencesPage", () => {
  it("Given the delegueur/offres/nouvelle/competences route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresNouvelleCompetencesPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: /^Trouvez le bon collaborateur\s*qu’il vous faut !$/ })[0]).toBeInTheDocument();
  });
});

describe("US-07 AppDelegueurOffresNouvelleConfirmationPage", () => {
  it("Given the delegueur/offres/nouvelle/confirmation route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresNouvelleConfirmationPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Félicitation" })[0]).toBeInTheDocument();
  });
});

describe("US-07 AppDelegueurOffresNouvellePage", () => {
  it("Given the delegueur/offres/nouvelle route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresNouvellePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Associez une ou plusieurs tâches" })[0]).toBeInTheDocument();
  });
});

describe("US-07 AppDelegueurOffresNouvellePiecesJointesPage", () => {
  it("Given the delegueur/offres/nouvelle/pieces-jointes route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresNouvellePiecesJointesPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: /^Faites parvenir des pièces\s*jointes nécessaires à votre\s*collaborateur$/ })[0]).toBeInTheDocument();
  });
});

describe("US-07 AppDelegueurOffresNouvelleTachePage", () => {
  it("Given the delegueur/offres/nouvelle/tache route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresNouvelleTachePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Déchargez vous de vos tâches et confier les à des collaborateurs" })[0]).toBeInTheDocument();
  });
});

describe("US-07 AppDelegueurOffresNouvelleTestsPage", () => {
  it("Given the delegueur/offres/nouvelle/tests route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurOffresNouvelleTestsPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: /^Jauger le niveau de vos futurs\s*collaborateurs pour faire le bon\s*choix !$/ })[0]).toBeInTheDocument();
  });
});

describe("US-06 AppDelegueurOffresPage", () => {
  it("Given the delegueur/offres route, When rendering its page, Then its first offer is shown", async () => {
    const page = await AppDelegueurOffresPage();

    render(page);

    expect(screen.getByRole("heading", { level: 3, name: "Back-end Developer" })).toBeInTheDocument();
  });
});

describe("TECH-05 AppDelegueurSuiviPage", () => {
  it("Given the delegueur/suivi route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurSuiviPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Suivi (délégueur)" })[0]).toBeInTheDocument();
  });
});

describe("US-09 AppDelegueurTrouverPostulantPage", () => {
  it("Given the delegueur/trouver-postulant route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppDelegueurTrouverPostulantPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Faites vous remarquer dès le premier instant et prenez le devant" })[0]).toBeInTheDocument();
  });
});
