import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/api", () => ({ apiFetch: vi.fn() }));

import { apiFetch } from "@/lib/api";
import LoginForm from "./LoginForm";

const apiFetchMock = vi.mocked(apiFetch);

function answer(body: unknown, status = 200) {
  apiFetchMock.mockResolvedValue(new Response(JSON.stringify(body), { status }));
}

// Remplit les deux champs puis clique sur le bouton de connexion.
async function logIn(identifier = "ada@example.com", password = "Password1") {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Nom d'utilisateur ou email"), identifier);
  await user.type(screen.getByLabelText("Mot de passe"), password);
  await user.click(screen.getByRole("button", { name: "Se connecter" }));
}

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
});

describe("US-05 LoginForm", () => {
  it("Given the login page, When rendering the form, Then the identifier and password fields are shown", () => {
    const form = <LoginForm />;

    render(form);

    expect(screen.getAllByLabelText(/Nom d'utilisateur ou email|Mot de passe/)).toHaveLength(2);
  });

  it("Given the login page, When rendering the form, Then a link leads to the register page", () => {
    const form = <LoginForm />;

    render(form);

    expect(screen.getByRole("link", { name: "Inscrivez-vous ici" })).toHaveAttribute("href", "/register");
  });

  it("Given filled fields, When submitting the form, Then the identifier and password are posted to /auth/login", async () => {
    answer({ sessionToken: "token-1", user: { account_type: "collaborator" } });
    render(<LoginForm />);

    await logIn();

    expect(apiFetchMock).toHaveBeenCalledWith("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: "ada@example.com", password: "Password1" }),
    });
  });

  it("Given accepted credentials, When logging in, Then the session token is kept in sessionStorage", async () => {
    answer({ sessionToken: "token-1", user: { account_type: "collaborator" } });
    render(<LoginForm />);

    await logIn();

    await waitFor(() => expect(sessionStorage.getItem("sessionToken")).toBe("token-1"));
  });

  it("Given accepted credentials, When logging in, Then a success message is shown", async () => {
    answer({ sessionToken: "token-1", user: { account_type: "collaborator" } });
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("status")).toHaveTextContent("Connexion réussie !");
  });

  it("Given a collaborator account, When logging in, Then the user is sent to the profile page", async () => {
    answer({ sessionToken: "token-1", user: { account_type: "collaborator" } });
    render(<LoginForm />);

    await logIn();

    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/collaborateur/profil"));
  });

  it("Given a delegator account, When logging in, Then the user is sent to the offers page", async () => {
    answer({ sessionToken: "token-1", user: { account_type: "delegator" } });
    render(<LoginForm />);

    await logIn();

    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/delegueur/offres"));
  });

  it("Given refused credentials with a message, When logging in, Then that message is shown", async () => {
    answer({ message: "Identifiants invalides." }, 401);
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("Identifiants invalides.");
  });

  it("Given several validation messages, When logging in, Then they are joined in one alert", async () => {
    answer({ message: ["identifier vide", "password trop court"] }, 400);
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("identifier vide, password trop court");
  });

  it("Given a refusal without message, When logging in, Then the default message is shown", async () => {
    answer({}, 401);
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("Identifiants incorrects.");
  });

  it("Given a refusal that is not JSON, When logging in, Then the default message is shown", async () => {
    apiFetchMock.mockResolvedValue(new Response("Bad gateway", { status: 502 }));
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("Identifiants incorrects.");
  });

  it("Given an answer without session token, When logging in, Then an explicit error is shown", async () => {
    answer({ user: { account_type: "collaborator" } });
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("Le serveur n'a pas retourné de jeton de session.");
  });

  it("Given an answer without session token, When logging in, Then nothing is stored", async () => {
    answer({});
    render(<LoginForm />);

    await logIn();

    await waitFor(() => expect(sessionStorage.getItem("sessionToken")).toBeNull());
  });

  it("Given a network failure, When logging in, Then the error message is shown", async () => {
    apiFetchMock.mockRejectedValue(new Error("Failed to fetch"));
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("Failed to fetch");
  });

  it("Given a failure that is not an Error, When logging in, Then a generic message is shown", async () => {
    apiFetchMock.mockRejectedValue("boom");
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("alert")).toHaveTextContent("Une erreur est survenue.");
  });

  it("Given a slow server, When logging in, Then the button shows that the request is running", async () => {
    apiFetchMock.mockReturnValue(new Promise(() => undefined));
    render(<LoginForm />);

    await logIn();

    expect(await screen.findByRole("button", { name: "Connexion en cours..." })).toBeInTheDocument();
  });

  it("Given a form whose fields are missing, When submitting it, Then a validation message is shown", () => {
    const { container } = render(<LoginForm />);
    container.querySelectorAll("input").forEach((input) => input.remove());

    fireEvent.submit(container.querySelector("form") as HTMLFormElement);

    expect(screen.getByRole("alert")).toHaveTextContent("Veuillez remplir les champs correctement.");
  });
});
