import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import Button from "./button";
import Card from "./card";
import Icon, { type IconName } from "./icon";
import Input from "./input";
import SectionTitle from "./sectionTitle";
import Stepper from "./stepper";
import TaskdLogo from "./taskd-logo";

describe("TECH-04 Button", () => {
  it("Given no address, When rendering a button, Then a real button of type button is shown", () => {
    const label = "Valider";

    render(<Button>{label}</Button>);

    expect(screen.getByRole("button", { name: label })).toHaveAttribute("type", "button");
  });

  it("Given an address, When rendering a button, Then a link to that address is shown", () => {
    const address = "/login";

    render(<Button href={address}>Se connecter</Button>);

    expect(screen.getByRole("link", { name: "Se connecter" })).toHaveAttribute("href", address);
  });

  it("Given a submit type, When rendering a button, Then the button submits forms", () => {
    const type = "submit";

    render(<Button type={type}>Envoyer</Button>);

    expect(screen.getByRole("button", { name: "Envoyer" })).toHaveAttribute("type", "submit");
  });

  it("Given the disabled option, When rendering a button, Then the button is disabled", () => {
    const disabled = true;

    render(<Button disabled={disabled}>Envoyer</Button>);

    expect(screen.getByRole("button", { name: "Envoyer" })).toBeDisabled();
  });

  it("Given a click handler, When clicking the button, Then the handler is called once", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Cliquer</Button>);

    await userEvent.click(screen.getByRole("button", { name: "Cliquer" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("Given the dark variant and an extra class, When rendering a button, Then both classes are applied", () => {
    const className = "w-full";

    render(<Button variant="dark" className={className}>Sombre</Button>);

    expect(screen.getByRole("button", { name: "Sombre" })).toHaveClass("bg-navy", "w-full");
  });

  it("Given the large size, When rendering a button, Then the large padding is applied", () => {
    const size = "lg";

    render(<Button size={size}>Grand</Button>);

    expect(screen.getByRole("button", { name: "Grand" })).toHaveClass("px-6");
  });
});

describe("TECH-04 Card", () => {
  it("Given some content, When rendering a card, Then the content is shown inside it", () => {
    const content = "Contenu du formulaire";

    render(<Card>{content}</Card>);

    expect(screen.getByText(content)).toBeInTheDocument();
  });
});

describe("TECH-04 Icon", () => {
  it("Given every icon name, When rendering them, Then each one draws at least one shape", () => {
    const names: IconName[] = [
      "search", "clock", "bookmark", "more", "mail", "bell", "arrowLeft", "arrowRight",
      "star", "check", "plus", "download", "close", "briefcase", "phone", "calendar",
      "user", "upload", "trophy", "wallet", "chevronDown", "pencil", "file",
    ];

    const empty = names.filter((name) => {
      const { container, unmount } = render(<Icon name={name} />);
      const drawn = container.querySelector("path, circle, rect");
      unmount();
      return drawn === null;
    });

    expect(empty).toEqual([]);
  });

  it("Given the star icon, When rendering it, Then it is filled", () => {
    const name = "star";

    const { container } = render(<Icon name={name} />);

    expect(container.querySelector("svg")).toHaveAttribute("fill", "currentColor");
  });

  it("Given another icon, When rendering it, Then it is only outlined and hidden from screen readers", () => {
    const name = "mail";

    const { container } = render(<Icon name={name} className="h-4 w-4" />);

    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("TECH-04 Input", () => {
  it("Given an id and a placeholder, When rendering an input, Then they are passed to the field", () => {
    const props = { id: "email", placeholder: "Votre email" };

    render(<Input {...props} />);

    expect(screen.getByPlaceholderText("Votre email")).toHaveAttribute("id", "email");
  });

  it("Given an extra class, When rendering an input, Then it is added to the common classes", () => {
    const className = "extra-class";

    render(<Input aria-label="Champ" className={className} />);

    expect(screen.getByLabelText("Champ")).toHaveClass("extra-class", "rounded-lg");
  });
});

describe("TECH-04 SectionTitle", () => {
  it("Given a title only, When rendering it, Then no subtitle paragraph is shown", () => {
    const title = "Fonctionnement";

    const { container } = render(<SectionTitle title={title} />);

    expect(container.querySelector("p")).toBeNull();
  });

  it("Given a title and a subtitle, When rendering it, Then both are shown", () => {
    const props = { title: "Fonctionnement", subtitle: "Comment ça marche" };

    render(<SectionTitle {...props} />);

    expect(screen.getByText("Comment ça marche")).toBeInTheDocument();
  });

  it("Given the left alignment, When rendering a title, Then the text is aligned left", () => {
    const align = "left";

    const { container } = render(<SectionTitle title="Titre" align={align} />);

    expect(container.firstChild).toHaveClass("text-left");
  });

  it("Given the default alignment, When rendering a title, Then the text is centered", () => {
    const title = "Titre";

    const { container } = render(<SectionTitle title={title} />);

    expect(container.firstChild).toHaveClass("text-center");
  });
});

describe("US-07 Stepper", () => {
  const steps = [
    { label: "Tâches", status: "done" as const },
    { label: "Compétences", status: "active" as const },
    { label: "Tests", status: "upcoming" as const },
  ];

  it("Given three steps, When rendering the stepper, Then each step label is listed", () => {
    const labels = steps.map((step) => step.label);

    render(<Stepper steps={steps} />);

    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(labels);
  });

  it("Given a done step, When rendering the stepper, Then only that step shows a check mark", () => {
    const given = steps;

    const { container } = render(<Stepper steps={given} />);

    expect(container.querySelectorAll("svg")).toHaveLength(1);
  });

  it("Given an active step, When rendering the stepper, Then its label is highlighted", () => {
    const given = steps;

    render(<Stepper steps={given} />);

    expect(screen.getByText("Compétences").parentElement).toHaveClass("text-[#5fc7a6]");
  });

  it("Given an upcoming step, When rendering the stepper, Then its label is greyed out", () => {
    const given = steps;

    render(<Stepper steps={given} />);

    expect(screen.getByText("Tests").parentElement).toHaveClass("text-[#c3ccd2]");
  });
});

describe("TECH-04 TaskdLogo", () => {
  it("Given no title, When rendering the logo, Then it is named TaskD", () => {
    const props = {};

    render(<TaskdLogo {...props} />);

    expect(screen.getByRole("img", { name: "TaskD" })).toBeInTheDocument();
  });

  it("Given a custom title, When rendering the logo, Then it uses that name", () => {
    const title = "Logo de l'équipe";

    render(<TaskdLogo title={title} />);

    expect(screen.getByRole("img", { name: title })).toBeInTheDocument();
  });
});
