import { render, screen } from "@testing-library/react";

import ConfirmationScreen from "./ConfirmationScreen";

const props = {
  title: "Félicitation",
  message: "Première ligne\nDeuxième ligne",
  imageSrc: "/assets/icons/medal-ribbon.png",
  imageAlt: "Validation",
  actions: [
    { label: "Okay", href: "/delegueur/offres", variant: "primary" as const },
    { label: "Retour", href: "/", variant: "dark" as const },
    { label: "Autre", href: "/offres", variant: "outline" as const },
  ],
};

describe("US-07 ConfirmationScreen", () => {
  it("Given a title, When rendering the screen, Then it is the main heading", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getByRole("heading", { level: 1, name: "Félicitation" })).toBeInTheDocument();
  });

  it("Given a two-line message, When rendering the screen, Then the line break is kept", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getByText(/Première ligne/).textContent).toBe("Première ligne\nDeuxième ligne");
  });

  it("Given an image, When rendering the screen, Then its alternative text is set", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getByAltText("Validation")).toBeInTheDocument();
  });

  it("Given three actions, When rendering the screen, Then each one is a link to its address", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/delegueur/offres",
      "/",
      "/offres",
    ]);
  });

  it("Given a primary action, When rendering the screen, Then it uses the primary colour", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getByRole("link", { name: "Okay" })).toHaveClass("bg-primary");
  });

  it("Given a dark action, When rendering the screen, Then it uses the navy colour", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getByRole("link", { name: "Retour" })).toHaveClass("bg-navy");
  });

  it("Given an outline action, When rendering the screen, Then it is drawn with a border", () => {
    const given = props;

    render(<ConfirmationScreen {...given} />);

    expect(screen.getByRole("link", { name: "Autre" })).toHaveClass("border-primary");
  });
});
