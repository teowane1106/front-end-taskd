import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/services/authServices", () => ({ register: vi.fn() }));

import { register } from "@/services/authServices";
import RegisterForm from "./RegisterForm";

const registerMock = vi.mocked(register);

// Remplit tous les champs texte du formulaire.
async function fillFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Nom"), "Lovelace");
  await user.type(screen.getByLabelText("Prénoms"), "Ada");
  await user.type(screen.getByLabelText("Téléphone"), "+22912345678");
  await user.type(screen.getByLabelText("Email"), "ada@example.com");
  await user.type(screen.getByLabelText("Profession"), "Engineer");
  await user.type(screen.getByLabelText("Mot de passe"), "Password1");
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "log").mockImplementation(() => undefined);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

describe("US-04 RegisterForm", () => {
  it("Given the register page, When rendering the form, Then both account types are offered", () => {
    const form = <RegisterForm />;

    render(form);

    expect(screen.getAllByRole("radio").map((radio) => radio.getAttribute("value"))).toEqual([
      "collaborator",
      "delegator",
    ]);
  });

  it("Given the register page, When rendering the form, Then a link leads to the login page", () => {
    const form = <RegisterForm />;

    render(form);

    expect(screen.getByRole("link", { name: "Connectez-vous ici" })).toHaveAttribute("href", "/login");
  });

  it("Given no account type chosen, When submitting the form, Then a message asks to choose one", () => {
    const { container } = render(<RegisterForm />);

    fireEvent.submit(container.querySelector("form") as HTMLFormElement);

    expect(screen.getByRole("alert")).toHaveTextContent("Veuillez choisir un type de compte.");
  });

  it("Given the terms not accepted, When submitting the form, Then a message asks to accept them", async () => {
    const { container } = render(<RegisterForm />);
    await userEvent.click(screen.getByRole("radio", { name: "Collaborateur" }));

    fireEvent.submit(container.querySelector("form") as HTMLFormElement);

    expect(screen.getByRole("alert")).toHaveTextContent("Veuillez accepter les conditions générales d'utilisation.");
  });

  it("Given an invalid form, When submitting it, Then the service is not called", () => {
    const { container } = render(<RegisterForm />);

    fireEvent.submit(container.querySelector("form") as HTMLFormElement);

    expect(registerMock).not.toHaveBeenCalled();
  });

  it("Given a complete form for a collaborator, When submitting it, Then the service receives the entered data", async () => {
    registerMock.mockResolvedValue({ message: "ok" });
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Collaborateur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(registerMock).toHaveBeenCalledWith({
      last_name: "Lovelace",
      first_name: "Ada",
      profession: "Engineer",
      phone_number: "+22912345678",
      email: "ada@example.com",
      password: "Password1",
      accept_cgu: true,
      account_type: "collaborator",
    });
  });

  it("Given a complete form for a delegator, When submitting it, Then the account type sent is delegator", async () => {
    registerMock.mockResolvedValue({ message: "ok" });
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Délégueur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(registerMock).toHaveBeenCalledWith(expect.objectContaining({ account_type: "delegator" }));
  });

  it("Given an accepted registration, When submitting the form, Then a success message is shown", async () => {
    registerMock.mockResolvedValue({ message: "ok" });
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Collaborateur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Votre inscription a été effectuée avec succès.");
  });

  it("Given an accepted registration, When submitting the form, Then the user is sent to the profile page", async () => {
    registerMock.mockResolvedValue({ message: "ok" });
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Collaborateur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/collaborateur/profil"));
  });

  it("Given a refused registration, When submitting the form, Then the server message is shown", async () => {
    registerMock.mockRejectedValue(new Error("Email déjà utilisé"));
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Collaborateur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Email déjà utilisé");
  });

  it("Given a failure that is not an Error, When submitting the form, Then a generic message is shown", async () => {
    registerMock.mockRejectedValue("boom");
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Collaborateur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Une erreur est survenue lors de l'inscription.");
  });

  it("Given a slow server, When submitting the form, Then the button shows that the request is running", async () => {
    registerMock.mockReturnValue(new Promise(() => undefined));
    const user = userEvent.setup();
    render(<RegisterForm />);
    await fillFields(user);
    await user.click(screen.getByRole("radio", { name: "Collaborateur" }));
    await user.click(screen.getByRole("checkbox"));

    await user.click(screen.getByRole("button", { name: "S'inscrire" }));

    expect(await screen.findByRole("button", { name: "Inscription en cours..." })).toBeDisabled();
  });
});
