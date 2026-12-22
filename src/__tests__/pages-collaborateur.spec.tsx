import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { quizQuestion } from "@/data/mock-quiz";
import AppCollaborateurConfirmationPage from "@/app/(app)/collaborateur/confirmation/page";
import AppCollaborateurCvPage from "@/app/(app)/collaborateur/cv/page";
import AppCollaborateurHistoriquePage from "@/app/(app)/collaborateur/historique/page";
import AppCollaborateurOffresOfferidPage from "@/app/(app)/collaborateur/offres/[offerId]/page";
import AppCollaborateurOffresPage from "@/app/(app)/collaborateur/offres/page";
import AppCollaborateurProfilNouveauPage from "@/app/(app)/collaborateur/profil/nouveau/page";
import AppCollaborateurProfilPage from "@/app/(app)/collaborateur/profil/page";
import AppCollaborateurSuiviPage from "@/app/(app)/collaborateur/suivi/page";
import AppCollaborateurTestsTestidPage from "@/app/(app)/collaborateur/tests/[testId]/page";
import AppCollaborateurTestsTestidScorePage from "@/app/(app)/collaborateur/tests/[testId]/score/page";
import AppCollaborateurTestsPage from "@/app/(app)/collaborateur/tests/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("US-07 AppCollaborateurConfirmationPage", () => {
  it("Given the collaborateur/confirmation route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurConfirmationPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Félicitation" })[0]).toBeInTheDocument();
  });
});

describe("US-08 AppCollaborateurCvPage", () => {
  it("Given the collaborateur/cv route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurCvPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Créer votre CV" })[0]).toBeInTheDocument();
  });
});

describe("TECH-05 AppCollaborateurHistoriquePage", () => {
  it("Given the collaborateur/historique route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurHistoriquePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Historique (collaborateur)" })[0]).toBeInTheDocument();
  });
});

describe("US-09 AppCollaborateurOffresOfferidPage", () => {
  it("Given the collaborateur/offres/[offerId] route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurOffresOfferidPage({ params: Promise.resolve({ offerId: "offer-1" }) });

    render(page);

    expect(screen.getAllByRole("heading", { name: "Conception de site web" })[0]).toBeInTheDocument();
  });
});

describe("US-09 AppCollaborateurOffresPage", () => {
  it("Given the collaborateur/offres route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurOffresPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Ajoutez encore plus d’offres et optimisez vos projets" })[0]).toBeInTheDocument();
  });
});

describe("US-08 AppCollaborateurProfilNouveauPage", () => {
  it("Given the collaborateur/profil/nouveau route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurProfilNouveauPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Ajouter un profil" })[0]).toBeInTheDocument();
  });
});

describe("US-08 AppCollaborateurProfilPage", () => {
  it("Given the collaborateur/profil route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurProfilPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Completez votre profil" })[0]).toBeInTheDocument();
  });
});

describe("TECH-05 AppCollaborateurSuiviPage", () => {
  it("Given the collaborateur/suivi route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurSuiviPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Suivi (collaborateur)" })[0]).toBeInTheDocument();
  });
});

describe("US-10 AppCollaborateurTestsTestidPage", () => {
  it("Given the collaborateur/tests/[testId] route, When rendering its page, Then its content is shown", async () => {
    const page = await AppCollaborateurTestsTestidPage({ params: Promise.resolve({ testId: "test-1" }) });

    render(page);

    expect(screen.getByText(quizQuestion.prompt)).toBeInTheDocument();
  });
});

describe("US-10 AppCollaborateurTestsTestidScorePage", () => {
  it("Given the collaborateur/tests/[testId]/score route, When rendering its page, Then its content is shown", async () => {
    const page = await AppCollaborateurTestsTestidScorePage({ params: Promise.resolve({ testId: "test-1" }) });

    render(page);

    expect(screen.getByText("Votre score:")).toBeInTheDocument();
  });
});

describe("US-10 AppCollaborateurTestsPage", () => {
  it("Given the collaborateur/tests route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppCollaborateurTestsPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Quiz test" })[0]).toBeInTheDocument();
  });
});
