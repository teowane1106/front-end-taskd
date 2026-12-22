import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import AppMessageriePage from "@/app/(app)/messagerie/page";
import AppNonAutorisePage from "@/app/(app)/non-autorise/page";
import AppNotificationsPage from "@/app/(app)/notifications/page";
import AppParametresPage from "@/app/(app)/parametres/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("TECH-05 AppMessageriePage", () => {
  it("Given the messagerie route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppMessageriePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Messagerie" })[0]).toBeInTheDocument();
  });
});

describe("TECH-05 AppNonAutorisePage", () => {
  it("Given the non-autorise route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppNonAutorisePage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Accès non autorisé" })[0]).toBeInTheDocument();
  });
});

describe("TECH-05 AppNotificationsPage", () => {
  it("Given the notifications route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppNotificationsPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Notifications" })[0]).toBeInTheDocument();
  });
});

describe("TECH-05 AppParametresPage", () => {
  it("Given the parametres route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AppParametresPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Paramètres" })[0]).toBeInTheDocument();
  });
});
