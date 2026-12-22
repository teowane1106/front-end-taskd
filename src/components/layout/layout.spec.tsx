import { render, screen } from "@testing-library/react";

import AppNavbar from "./AppNavbar";
import AuthenticatedHeader from "./AuthenticatedHeader";
import AuthPageShell from "./AuthPageShell";
import Footer from "./Footer";
import PageContainer from "./PageContainer";
import PublicNavbar from "./PublicNavbar";
import PublicPageShell from "./PublicPageShell";

describe("TECH-04 AppNavbar", () => {
  it("Given the connected area menu is not built yet, When rendering it, Then nothing is displayed", () => {
    const menu = <AppNavbar />;

    const { container } = render(menu);

    expect(container).toBeEmptyDOMElement();
  });
});

describe("TECH-04 PageContainer", () => {
  it("Given content and an extra class, When rendering the container, Then both are applied", () => {
    const className = "py-8";

    render(<PageContainer className={className}>Contenu</PageContainer>);

    expect(screen.getByText("Contenu")).toHaveClass("max-w-[1360px]", "py-8");
  });

  it("Given content without extra class, When rendering the container, Then the content is shown", () => {
    const content = "Contenu seul";

    render(<PageContainer>{content}</PageContainer>);

    expect(screen.getByText(content)).toBeInTheDocument();
  });
});

describe("US-01 PublicNavbar", () => {
  it("Given the public menu, When rendering it, Then the three navigation links are listed", () => {
    const menu = <PublicNavbar />;

    render(menu);

    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent),
    ).toEqual(["Chercher une tâche", "Déléguer une tâche", "Pourquoi TaskD"]);
  });

  it("Given an active page, When rendering the menu, Then that link is marked as the current page", () => {
    const active = "Déléguer une tâche";

    render(<PublicNavbar active={active} />);

    expect(screen.getByRole("link", { name: active })).toHaveAttribute("aria-current", "page");
  });

  it("Given no active page, When rendering the menu, Then no link is marked as current", () => {
    const menu = <PublicNavbar />;

    const { container } = render(menu);

    expect(container.querySelector("[aria-current]")).toBeNull();
  });

  it("Given the public menu, When rendering it, Then the login button leads to /login", () => {
    const menu = <PublicNavbar />;

    render(menu);

    expect(screen.getByRole("link", { name: "Se connecter" })).toHaveAttribute("href", "/login");
  });

  it("Given the public menu, When rendering it, Then the register button leads to /register", () => {
    const menu = <PublicNavbar />;

    render(menu);

    expect(screen.getByRole("link", { name: "S'inscrire" })).toHaveAttribute("href", "/register");
  });

  it("Given the public menu, When rendering it, Then the logo leads back to the home page", () => {
    const menu = <PublicNavbar />;

    render(menu);

    expect(screen.getByRole("link", { name: "TaskD, retour à l'accueil" })).toHaveAttribute("href", "/");
  });
});

describe("US-06 AuthenticatedHeader", () => {
  it("Given the default variant, When rendering the header, Then the delegator links are listed", () => {
    const header = <AuthenticatedHeader />;

    render(header);

    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Mes offres",
      "Trouver un postulant",
      "Suivi de tâches",
      "Historiques",
    ]);
  });

  it("Given the quiz variant, When rendering the header, Then the tests link replaces the search link", () => {
    const variant = "quiz";

    render(<AuthenticatedHeader variant={variant} />);

    expect(screen.getByRole("link", { name: "Mes tests" })).toHaveAttribute("href", "/collaborateur/tests");
  });

  it("Given no active label, When rendering the header, Then Mes offres is the current page", () => {
    const header = <AuthenticatedHeader />;

    render(header);

    expect(screen.getByRole("link", { name: "Mes offres" })).toHaveAttribute("aria-current", "page");
  });

  it("Given another active label, When rendering the header, Then that link is the current page", () => {
    const activeLabel = "Historiques";

    render(<AuthenticatedHeader activeLabel={activeLabel} />);

    expect(screen.getByRole("link", { name: "Historiques" })).toHaveAttribute("aria-current", "page");
  });

  it("Given the header, When rendering it, Then the messaging, notifications and account links are present", () => {
    const header = <AuthenticatedHeader />;

    render(header);

    expect(
      ["Messagerie", "Notifications", "Mon compte"].map((name) =>
        screen.getByRole("link", { name }).getAttribute("href"),
      ),
    ).toEqual(["/messagerie", "/notifications", "/parametres"]);
  });
});

describe("TECH-04 Footer", () => {
  it("Given the footer, When rendering it, Then its column headings and the partners heading are shown", () => {
    const footer = <Footer />;

    render(footer);

    expect(
      screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(["A propos", "Termes", "Informations supplémentaires", "Partenaires"]);
  });

  it("Given the footer, When rendering it, Then the terms of use link leads to /cgu", () => {
    const footer = <Footer />;

    render(footer);

    expect(screen.getByRole("link", { name: "Conditions d'utilisations" })).toHaveAttribute("href", "/cgu");
  });
});

describe("TECH-04 PublicPageShell", () => {
  it("Given some content, When rendering the shell, Then the content sits in the main area", () => {
    const content = "Contenu public";

    render(<PublicPageShell>{content}</PublicPageShell>);

    expect(screen.getByRole("main")).toHaveTextContent(content);
  });

  it("Given an active label, When rendering the shell, Then the public menu marks it as current", () => {
    const active = "Chercher une tâche";

    render(<PublicPageShell active={active}>Contenu</PublicPageShell>);

    expect(screen.getByRole("link", { name: active })).toHaveAttribute("aria-current", "page");
  });

  it("Given some content, When rendering the shell, Then a footer closes the page", () => {
    const content = "Contenu";

    render(<PublicPageShell>{content}</PublicPageShell>);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});

describe("US-06 AuthPageShell", () => {
  it("Given some content, When rendering the shell, Then the content sits in the main area", () => {
    const content = "Contenu connecté";

    render(<AuthPageShell>{content}</AuthPageShell>);

    expect(screen.getByRole("main")).toHaveTextContent(content);
  });

  it("Given the default background, When rendering the shell, Then the main area is light grey", () => {
    const shell = <AuthPageShell>Contenu</AuthPageShell>;

    render(shell);

    expect(screen.getByRole("main")).toHaveClass("bg-neutral-50");
  });

  it("Given the white background, When rendering the shell, Then the main area is white", () => {
    const background = "white";

    render(<AuthPageShell background={background}>Contenu</AuthPageShell>);

    expect(screen.getByRole("main")).toHaveClass("bg-white");
  });

  it("Given an active label, When rendering the shell, Then the connected menu marks it as current", () => {
    const activeLabel = "Suivi de tâches";

    render(<AuthPageShell activeLabel={activeLabel}>Contenu</AuthPageShell>);

    expect(screen.getByRole("link", { name: activeLabel })).toHaveAttribute("aria-current", "page");
  });
});
