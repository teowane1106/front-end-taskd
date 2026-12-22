import { render, screen } from "@testing-library/react";

import BenefitItem from "./BenefitItem";
import CallToAction from "./CallToAction";
import CheckList from "./CheckList";
import FeatureList from "./FeatureList";
import HeroSection from "./HeroSection";
import { benefits, type Benefit } from "./homeContent";
import PartnerLogos from "./PartnerLogos";
import RoleCallout from "./RoleCallout";
import SplitSection from "./SplitSection";
import Testimonials from "./Testimonials";

describe("US-01 HeroSection", () => {
  it("Given the home page, When rendering the hero, Then the main heading is shown", () => {
    const hero = <HeroSection />;

    render(hero);

    expect(
      screen.getByRole("heading", { level: 1, name: "Déléguez facilement les tâches n'importe quand et n'importe où" }),
    ).toBeInTheDocument();
  });

  it("Given the home page, When rendering the hero, Then a button leads to the offer creation", () => {
    const hero = <HeroSection />;

    render(hero);

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/delegueur/offres/nouvelle",
      "/offres",
    ]);
  });
});

describe("US-01 CheckList", () => {
  it("Given the home page, When rendering the checklist, Then four advantages are listed", () => {
    const list = <CheckList />;

    render(list);

    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("Given the home page, When rendering the checklist, Then the first advantage is about finding collaborators", () => {
    const list = <CheckList />;

    render(list);

    expect(screen.getByText("Trouvez des collaborateurs facilement")).toBeInTheDocument();
  });
});

describe("US-01 FeatureList", () => {
  it("Given the home page, When rendering the features, Then the three benefits are listed", () => {
    const list = <FeatureList />;

    render(list);

    expect(screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)).toEqual([
      "Qualité de travail",
      "Optimiser vos tâches",
      "Transaction sécurisée",
    ]);
  });
});

describe("US-01 BenefitItem", () => {
  it("Given a benefit, When rendering it, Then its title and description are shown", () => {
    const benefit: Benefit = { id: "x", title: "Titre d'avantage", description: "Description d'avantage", tone: "brand" };

    render(<BenefitItem benefit={benefit} />);

    expect(screen.getByRole("heading", { name: "Titre d'avantage" }).nextElementSibling).toHaveTextContent(
      "Description d'avantage",
    );
  });

  it("Given a success benefit, When rendering it, Then the pill uses the success colour", () => {
    const benefit: Benefit = { ...benefits[0], tone: "success" };

    const { container } = render(<BenefitItem benefit={benefit} />);

    expect(container.querySelector("span")).toHaveClass("bg-success");
  });

  it("Given a sun benefit, When rendering it, Then the pill uses the sun colour", () => {
    const benefit: Benefit = { ...benefits[0], tone: "sun" };

    const { container } = render(<BenefitItem benefit={benefit} />);

    expect(container.querySelector("span")).toHaveClass("bg-sun");
  });

  it("Given a brand benefit, When rendering it, Then the pill uses the brand colour", () => {
    const benefit: Benefit = { ...benefits[0], tone: "brand" };

    const { container } = render(<BenefitItem benefit={benefit} />);

    expect(container.querySelector("span")).toHaveClass("bg-brand");
  });
});

describe("US-01 PartnerLogos", () => {
  it("Given the home page, When rendering the partners, Then five logos are shown", () => {
    const partners = <PartnerLogos />;

    render(partners);

    expect(screen.getAllByRole("img")).toHaveLength(5);
  });

  it("Given the home page, When rendering the partners, Then the section is introduced", () => {
    const partners = <PartnerLogos />;

    render(partners);

    expect(screen.getByText("Accompagné par")).toBeInTheDocument();
  });
});

describe("US-01 RoleCallout", () => {
  it("Given the home page, When rendering the callout, Then its heading is shown", () => {
    const callout = <RoleCallout />;

    render(callout);

    expect(
      screen.getByRole("heading", { name: "Faites partie des professionnels les plus sollicités" }),
    ).toBeInTheDocument();
  });

  it("Given the home page, When rendering the callout, Then the button leads to the register page", () => {
    const callout = <RoleCallout />;

    render(callout);

    expect(screen.getByRole("link", { name: "Trouver une tâche" })).toHaveAttribute("href", "/register");
  });
});

describe("US-01 CallToAction", () => {
  it("Given the home page, When rendering the call to action, Then its heading is shown", () => {
    const callToAction = <CallToAction />;

    render(callToAction);

    expect(
      screen.getByRole("heading", { name: "Donnez des tâches et gagnez en temps et en productivité" }),
    ).toBeInTheDocument();
  });

  it("Given the home page, When rendering the call to action, Then the button leads to the offer creation", () => {
    const callToAction = <CallToAction />;

    render(callToAction);

    expect(screen.getByRole("link", { name: "Déléguer une tâche" })).toHaveAttribute(
      "href",
      "/delegueur/offres/nouvelle",
    );
  });
});

describe("US-01 Testimonials", () => {
  it("Given the home page, When rendering the testimonials, Then the section heading is shown", () => {
    const testimonials = <Testimonials />;

    render(testimonials);

    expect(screen.getByRole("heading", { level: 2, name: "Nos utilisateurs disent" })).toBeInTheDocument();
  });

  it("Given the home page, When rendering the testimonials, Then each author has a portrait", () => {
    const testimonials = <Testimonials />;

    render(testimonials);

    expect(screen.getByAltText("Portrait de Marc Tayson")).toBeInTheDocument();
  });
});

describe("US-01 SplitSection", () => {
  const props = { imageSrc: "/assets/test.png", imageAlt: "Image de test", aspectClass: "aspect-video" };

  it("Given some content, When rendering the section, Then the content and the image are shown", () => {
    const given = props;

    render(<SplitSection {...given}>Texte de la section</SplitSection>);

    expect(screen.getByText("Texte de la section")).toBeInTheDocument();
  });

  it("Given an id, When rendering the section, Then the id is set so that links can target it", () => {
    const given = { ...props, id: "pourquoi-taskd" };

    const { container } = render(<SplitSection {...given}>Texte</SplitSection>);

    expect(container.querySelector("section")).toHaveAttribute("id", "pourquoi-taskd");
  });

  it("Given an aspect class, When rendering the section, Then the image holder uses it", () => {
    const given = props;

    render(<SplitSection {...given}>Texte</SplitSection>);

    expect(screen.getByAltText("Image de test").parentElement).toHaveClass("aspect-video");
  });
});
