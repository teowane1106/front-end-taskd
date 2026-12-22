import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import PublicAProposPage from "@/app/(public)/a-propos/page";
import PublicCguPage from "@/app/(public)/cgu/page";
import PublicConfidentialitePage from "@/app/(public)/confidentialite/page";
import PublicDeleguerPage from "@/app/(public)/deleguer/page";
import PublicFonctionnementPage from "@/app/(public)/fonctionnement/page";
import PublicOffresPage from "@/app/(public)/offres/page";
import PublicPage from "@/app/(public)/page";
import PublicQuizIntroductionPage from "@/app/(public)/quiz/introduction/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("US-01 PublicAProposPage", () => {
  it("Given the a-propos route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicAProposPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "À propos" })[0]).toBeInTheDocument();
  });
});

describe("US-01 PublicCguPage", () => {
  it("Given the cgu route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicCguPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "CGU" })[0]).toBeInTheDocument();
  });
});

describe("US-01 PublicConfidentialitePage", () => {
  it("Given the confidentialite route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicConfidentialitePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Confidentialité" })[0]).toBeInTheDocument();
  });
});

describe("US-01 PublicDeleguerPage", () => {
  it("Given the deleguer route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicDeleguerPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Déléguez vos tâches, restez productif" })[0]).toBeInTheDocument();
  });
});

describe("US-01 PublicFonctionnementPage", () => {
  it("Given the fonctionnement route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicFonctionnementPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Fonctionnement" })[0]).toBeInTheDocument();
  });
});

describe("US-01 PublicOffresPage", () => {
  it("Given the offres route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicOffresPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Offres" })[0]).toBeInTheDocument();
  });
});

describe("US-01 PublicPage", () => {
  it("Given the home route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Déléguez facilement les tâches n'importe quand et n'importe où" })[0]).toBeInTheDocument();
  });
});

describe("US-10 PublicQuizIntroductionPage", () => {
  it("Given the quiz/introduction route, When rendering its page, Then its main heading is shown", async () => {
    const page = await PublicQuizIntroductionPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Quiz test" })[0]).toBeInTheDocument();
  });
});
