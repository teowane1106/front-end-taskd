import { render, screen } from "@testing-library/react";

import AuthAside from "./AuthAside";
import AuthField from "./AuthField";
import type { AuthFieldData } from "./authContent";
import { loginFields } from "./loginContent";
import LoginAside from "./LoginAside";
import { registerFields } from "./registerContent";
import RegisterAside from "./RegisterAside";

const field: AuthFieldData = {
  id: "email",
  name: "email",
  label: "Adresse email",
  type: "email",
  placeholder: "vous@example.com",
  autoComplete: "email",
  layout: "half",
};

describe("US-04 AuthField", () => {
  it("Given a field description, When rendering it, Then the label is linked to the input", () => {
    const given = field;

    render(<AuthField field={given} />);

    expect(screen.getByLabelText("Adresse email")).toHaveAttribute("name", "email");
  });

  it("Given an email field, When rendering it, Then the input has the right type and placeholder", () => {
    const given = field;

    render(<AuthField field={given} />);

    expect(screen.getByPlaceholderText("vous@example.com")).toHaveAttribute("type", "email");
  });

  it("Given a field description, When rendering it, Then the input is required", () => {
    const given = field;

    render(<AuthField field={given} />);

    expect(screen.getByLabelText("Adresse email")).toBeRequired();
  });

  it("Given a full-width field, When rendering it, Then it spans both columns", () => {
    const wide = { ...field, layout: "full" as const };

    const { container } = render(<AuthField field={wide} />);

    expect(container.firstChild).toHaveClass("sm:col-span-2");
  });

  it("Given a half-width field, When rendering it, Then it does not span both columns", () => {
    const given = field;

    const { container } = render(<AuthField field={given} />);

    expect(container.firstChild).not.toHaveClass("sm:col-span-2");
  });
});

describe("US-05 form field descriptions", () => {
  it("Given the login fields, When reading them, Then they ask for an identifier and a password", () => {
    const fields = loginFields;

    const names = fields.map((item) => item.name);

    expect(names).toEqual(["identifiant", "motDePasse"]);
  });

  it("Given the register fields, When reading them, Then every field has a unique id", () => {
    const fields = registerFields;

    const ids = new Set(fields.map((item) => item.id));

    expect(ids.size).toBe(fields.length);
  });
});

describe("US-05 AuthAside", () => {
  const props = {
    title: "Titre de test",
    description: "Description de test",
    imageSrc: "/assets/test.png",
    imageAlt: "Illustration de test",
  };

  it("Given a title, When rendering the aside, Then it is the main heading", () => {
    const given = props;

    render(<AuthAside {...given} />);

    expect(screen.getByRole("heading", { level: 1, name: "Titre de test" })).toBeInTheDocument();
  });

  it("Given a description, When rendering the aside, Then it is shown", () => {
    const given = props;

    render(<AuthAside {...given} />);

    expect(screen.getByText("Description de test")).toBeInTheDocument();
  });

  it("Given an image, When rendering the aside, Then the image has its alternative text", () => {
    const given = props;

    render(<AuthAside {...given} />);

    expect(screen.getByAltText("Illustration de test")).toBeInTheDocument();
  });

  it("Given the aside, When rendering it, Then the back link leads to the home page", () => {
    const given = props;

    render(<AuthAside {...given} />);

    expect(screen.getByRole("link", { name: "Retour" })).toHaveAttribute("href", "/");
  });

  it("Given a custom image height, When rendering the aside, Then the image uses it", () => {
    const given = { ...props, imageHeight: 400 };

    render(<AuthAside {...given} />);

    expect(screen.getByAltText("Illustration de test")).toHaveAttribute("height", "400");
  });

  it("Given no image height, When rendering the aside, Then the default height is used", () => {
    const given = props;

    render(<AuthAside {...given} />);

    expect(screen.getByAltText("Illustration de test")).toHaveAttribute("height", "727");
  });
});

describe("US-05 LoginAside", () => {
  it("Given the login page, When rendering its aside, Then the heading invites to connect", () => {
    const aside = <LoginAside />;

    render(aside);

    expect(screen.getByRole("heading", { level: 1, name: "Connectez vous" })).toBeInTheDocument();
  });
});

describe("US-04 RegisterAside", () => {
  it("Given the register page, When rendering its aside, Then the heading invites to register", () => {
    const aside = <RegisterAside />;

    render(aside);

    expect(screen.getByRole("heading", { level: 1, name: "Inscrivez-vous ici" })).toBeInTheDocument();
  });
});
