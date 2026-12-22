import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { vi } from "vitest";

vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "font-geist-sans" }),
  Geist_Mono: () => ({ variable: "font-geist-mono" }),
}));

import AppLayout from "@/app/(app)/layout";
import AuthLayout from "@/app/(auth)/layout";
import PublicLayout from "@/app/(public)/layout";
import RootLayout, { metadata } from "@/app/layout";
import NotFound from "@/app/not-found";

describe("TECH-04 RootLayout", () => {
  it("Given a child page, When rendering the root layout, Then the document language is French", () => {
    const child = <p>Contenu</p>;

    const html = renderToStaticMarkup(<RootLayout params={Promise.resolve({})}>{child}</RootLayout>);

    expect(html).toContain('<html lang="fr"');
  });

  it("Given a child page, When rendering the root layout, Then both font variables are applied", () => {
    const child = <p>Contenu</p>;

    const html = renderToStaticMarkup(<RootLayout params={Promise.resolve({})}>{child}</RootLayout>);

    expect(html).toContain("font-geist-sans font-geist-mono");
  });

  it("Given a child page, When rendering the root layout, Then the child is placed inside the body", () => {
    const child = <p>Contenu</p>;

    const html = renderToStaticMarkup(<RootLayout params={Promise.resolve({})}>{child}</RootLayout>);

    expect(html).toMatch(/<body[^>]*><p>Contenu<\/p><\/body>/);
  });

  it("Given the metadata, When reading it, Then the site has a title and a description", () => {
    const given = metadata;

    const filled = Boolean(given.title) && Boolean(given.description);

    expect(filled).toBe(true);
  });
});

describe("TECH-04 AppLayout", () => {
  it("Given a child page, When rendering the connected area layout, Then the child is shown as is", () => {
    const child = <p>Contenu connecté</p>;

    render(<AppLayout>{child}</AppLayout>);

    expect(screen.getByText("Contenu connecté")).toBeInTheDocument();
  });
});

describe("TECH-04 AuthLayout", () => {
  it("Given a child page, When rendering the auth layout, Then the child sits in a light grey main area", () => {
    const child = <p>Formulaire</p>;

    render(<AuthLayout>{child}</AuthLayout>);

    expect(screen.getByRole("main")).toHaveClass("bg-neutral-50");
  });
});

describe("US-01 PublicLayout", () => {
  it("Given a child page, When rendering the public layout, Then the menu comes first", () => {
    const child = <main>Page publique</main>;

    const { container } = render(<PublicLayout>{child}</PublicLayout>);

    expect(container.firstElementChild?.tagName).toBe("HEADER");
  });

  it("Given a child page, When rendering the public layout, Then the footer comes last", () => {
    const child = <main>Page publique</main>;

    const { container } = render(<PublicLayout>{child}</PublicLayout>);

    expect(container.lastElementChild?.tagName).toBe("FOOTER");
  });

  it("Given a child page, When rendering the public layout, Then the child is shown between them", () => {
    const child = <main>Page publique</main>;

    render(<PublicLayout>{child}</PublicLayout>);

    expect(screen.getByRole("main")).toHaveTextContent("Page publique");
  });
});

describe("TECH-04 NotFound", () => {
  it("Given an unknown address, When rendering the not-found page, Then it says the page cannot be found", () => {
    const page = <NotFound />;

    render(page);

    expect(screen.getByRole("heading", { level: 1, name: "Page introuvable" })).toBeInTheDocument();
  });
});
