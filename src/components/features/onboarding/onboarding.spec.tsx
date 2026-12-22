import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, vi } from "vitest";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

import { profileOptions } from "@/data/mock-profiles";
import CreateCvContent from "./CreateCvContent";
import CreateProfileContent from "./CreateProfileContent";
import ProfileIntro from "./ProfileIntro";
import ProfileOptionItem from "./ProfileOptionItem";
import ProfileWizardCard from "./ProfileWizardCard";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("US-08 ProfileIntro", () => {
  it("Given a back address, When rendering the intro, Then the back link leads to it", () => {
    const backHref = "/register";

    render(<ProfileIntro backHref={backHref} />);

    expect(screen.getByRole("link", { name: "Retour" })).toHaveAttribute("href", "/register");
  });

  it("Given the intro, When rendering it, Then the main heading asks to complete the profile", () => {
    const backHref = "/register";

    render(<ProfileIntro backHref={backHref} />);

    expect(screen.getByRole("heading", { level: 1, name: "Completez votre profil" })).toBeInTheDocument();
  });

  it("Given the intro, When rendering it, Then the illustration has a descriptive text", () => {
    const backHref = "/register";

    render(<ProfileIntro backHref={backHref} />);

    expect(screen.getByAltText("Illustration de documents de profil")).toBeInTheDocument();
  });
});

describe("US-08 ProfileOptionItem", () => {
  it("Given an option at index 1, When rendering it, Then the displayed number is 2 and the label is shown", () => {
    const option = profileOptions[0];

    render(<ProfileOptionItem option={option} index={1} isSelected={false} onSelect={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveTextContent(`2${option.label}`);
  });

  it("Given a selected option, When rendering it, Then it is marked as pressed", () => {
    const option = profileOptions[0];

    render(<ProfileOptionItem option={option} index={0} isSelected onSelect={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("Given an unselected option, When rendering it, Then it is not marked as pressed", () => {
    const option = profileOptions[0];

    render(<ProfileOptionItem option={option} index={0} isSelected={false} onSelect={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
  });

  it("Given a click handler, When clicking the option, Then the handler receives the option id", async () => {
    const onSelect = vi.fn();
    render(<ProfileOptionItem option={profileOptions[1]} index={1} isSelected={false} onSelect={onSelect} />);

    await userEvent.click(screen.getByRole("button"));

    expect(onSelect).toHaveBeenCalledWith(profileOptions[1].id);
  });
});

describe("US-08 ProfileWizardCard", () => {
  const baseProps = {
    options: profileOptions,
    selectedId: profileOptions[0].id,
    previousHref: "/register",
  };

  it("Given two options, When rendering the card, Then both are listed with their numbers", () => {
    const given = baseProps;

    render(<ProfileWizardCard {...given} onSelect={vi.fn()} onAddProfile={vi.fn()} onNext={vi.fn()} />);

    expect(screen.getAllByRole("button", { pressed: false }).concat(screen.getAllByRole("button", { pressed: true })).length).toBe(2);
  });

  it("Given a selected id, When rendering the card, Then only that option is pressed", () => {
    const given = baseProps;

    render(<ProfileWizardCard {...given} onSelect={vi.fn()} onAddProfile={vi.fn()} onNext={vi.fn()} />);

    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
  });

  it("Given the card, When clicking Ajouter un profil, Then the add handler is called", async () => {
    const onAddProfile = vi.fn();
    render(<ProfileWizardCard {...baseProps} onSelect={vi.fn()} onAddProfile={onAddProfile} onNext={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: "Ajouter un profil" }));

    expect(onAddProfile).toHaveBeenCalledOnce();
  });

  it("Given the card, When clicking Suivant, Then the next handler is called", async () => {
    const onNext = vi.fn();
    render(<ProfileWizardCard {...baseProps} onSelect={vi.fn()} onAddProfile={vi.fn()} onNext={onNext} />);

    await userEvent.click(screen.getByRole("button", { name: "Suivant" }));

    expect(onNext).toHaveBeenCalledOnce();
  });

  it("Given a previous address, When rendering the card, Then the Précédent link leads to it", () => {
    const given = baseProps;

    render(<ProfileWizardCard {...given} onSelect={vi.fn()} onAddProfile={vi.fn()} onNext={vi.fn()} />);

    expect(screen.getByRole("link", { name: "Précédent" })).toHaveAttribute("href", "/register");
  });

  it("Given the card, When clicking the second option, Then the select handler receives its id", async () => {
    const onSelect = vi.fn();
    render(<ProfileWizardCard {...baseProps} onSelect={onSelect} onAddProfile={vi.fn()} onNext={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: /Informaticien réseau/ }));

    expect(onSelect).toHaveBeenCalledWith("network");
  });
});

describe("US-08 CreateProfileContent", () => {
  it("Given the profile page, When rendering it, Then the first option is selected by default", () => {
    const page = <CreateProfileContent />;

    render(page);

    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent("Expert en sécurité informatique");
  });

  it("Given the profile page, When clicking the second option, Then only that option is selected", async () => {
    render(<CreateProfileContent />);

    await userEvent.click(screen.getByRole("button", { name: /Informaticien réseau/ }));

    expect(screen.getByRole("button", { pressed: true })).toHaveTextContent("Informaticien réseau");
  });

  it("Given the profile page, When clicking Ajouter un profil, Then the user goes to the new profile page", async () => {
    render(<CreateProfileContent />);

    await userEvent.click(screen.getByRole("button", { name: "Ajouter un profil" }));

    expect(router.push).toHaveBeenCalledWith("/collaborateur/profil/nouveau");
  });

  it("Given the profile page, When clicking Suivant, Then the user goes to the offers page", async () => {
    render(<CreateProfileContent />);

    await userEvent.click(screen.getByRole("button", { name: "Suivant" }));

    expect(router.push).toHaveBeenCalledWith("/delegueur/offres");
  });
});

describe("US-08 CreateCvContent", () => {
  it("Given the CV page, When rendering it, Then the main heading is shown", () => {
    const page = <CreateCvContent />;

    render(page);

    expect(screen.getByRole("heading", { level: 1, name: "Créer votre CV" })).toBeInTheDocument();
  });

  it("Given the CV page, When rendering it, Then the three sections are present", () => {
    const page = <CreateCvContent />;

    render(page);

    expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
      "Expérience",
      "Compétence",
      "Biographie",
    ]);
  });

  it("Given the CV page, When rendering it, Then the back link leads to the profile page", () => {
    const page = <CreateCvContent />;

    render(page);

    expect(screen.getByRole("link", { name: "Retour" })).toHaveAttribute("href", "/collaborateur/profil");
  });

  it("Given the CV page, When typing a function, Then the field keeps the typed text", async () => {
    render(<CreateCvContent />);

    await userEvent.type(screen.getByLabelText("Entrer votre fonction"), "Développeuse");

    expect(screen.getByLabelText("Entrer votre fonction")).toHaveValue("Développeuse");
  });
});
