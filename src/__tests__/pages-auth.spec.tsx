import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import AuthForgotPasswordPage from "@/app/(auth)/forgot-password/page";
import AuthLoginPage from "@/app/(auth)/login/page";
import AuthRegisterPage from "@/app/(auth)/register/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("US-05 AuthForgotPasswordPage", () => {
  it("Given the forgot-password route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AuthForgotPasswordPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Mot de passe oublié" })[0]).toBeInTheDocument();
  });
});

describe("US-05 AuthLoginPage", () => {
  it("Given the login route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AuthLoginPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Connectez vous" })[0]).toBeInTheDocument();
  });
});

describe("US-04 AuthRegisterPage", () => {
  it("Given the register route, When rendering its page, Then its main heading is shown", async () => {
    const page = await AuthRegisterPage();

    render(page);

    expect(screen.getAllByRole("heading", { name: "Inscrivez-vous ici" })[0]).toBeInTheDocument();
  });
});
