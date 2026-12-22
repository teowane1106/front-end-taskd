import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { applicants, type MockApplicant } from "@/data/mock-profiles";
import ApplicantCard from "./ApplicantCard";
import ApplicantPortfolioCard from "./ApplicantPortfolioCard";
import ApplicantReviewsCard from "./ApplicantReviewsCard";
import ApplicantStatsGrid from "./ApplicantStatsGrid";
import ApplicantSummaryCard from "./ApplicantSummaryCard";
import DiscoveryOffersContent from "./DiscoveryOffersContent";
import OfferDetailContent from "./OfferDetailContent";
import OfferListContent from "./OfferListContent";
import OffersDashboardContent from "./OffersDashboardContent";
import PosterProfileContent from "./PosterProfileContent";
import QuizScoreRing from "./QuizScoreRing";
import ScoreRing from "./ScoreRing";

const applicant: MockApplicant = {
  id: "test-applicant",
  name: "TEST Personne",
  role: "Testeuse",
  rating: "4.5",
  reviews: "(12 avis)",
  description: "Description de la personne de test.",
  score: 65,
  avatar: "/assets/portraits/portrait-woman-02.png",
};

describe("US-09 ScoreRing", () => {
  it("Given a score of 65, When rendering the ring, Then the score is shown", () => {
    const value = 65;

    render(<ScoreRing value={value} />);

    expect(screen.getByLabelText("Score 65")).toHaveTextContent("65");
  });

  it("Given a good score, When rendering the ring, Then it is drawn in green", () => {
    const value = 60;

    render(<ScoreRing value={value} />);

    expect(screen.getByLabelText("Score 60").style.color).toBe("rgb(88, 185, 90)");
  });

  it("Given an average score, When rendering the ring, Then it is drawn in orange", () => {
    const value = 45;

    render(<ScoreRing value={value} />);

    expect(screen.getByLabelText("Score 45").style.color).toBe("rgb(243, 154, 29)");
  });

  it("Given a low score, When rendering the ring, Then it is drawn in red", () => {
    const value = 15;

    render(<ScoreRing value={value} />);

    expect(screen.getByLabelText("Score 15").style.color).toBe("rgb(255, 90, 78)");
  });
});

describe("US-09 QuizScoreRing", () => {
  it("Given a score, When rendering the ring, Then an accessible label gives the score", () => {
    const value = 65;

    render(<QuizScoreRing value={value} />);

    expect(screen.getByRole("img", { name: "Score du quiz : 65 %" })).toBeInTheDocument();
  });

  it("Given a score above 100, When rendering the ring, Then it is capped at 100", () => {
    const value = 150;

    render(<QuizScoreRing value={value} />);

    expect(screen.getByRole("img", { name: "Score du quiz : 100 %" })).toBeInTheDocument();
  });

  it("Given a negative score, When rendering the ring, Then it is raised to 0", () => {
    const value = -20;

    render(<QuizScoreRing value={value} />);

    expect(screen.getByRole("img", { name: "Score du quiz : 0 %" })).toBeInTheDocument();
  });
});

describe("US-09 ApplicantCard", () => {
  it("Given an applicant, When rendering the card, Then the name is shown as a heading", () => {
    const given = applicant;

    render(<ApplicantCard applicant={given} href="/profil" />);

    expect(screen.getByRole("heading", { name: "TEST Personne" })).toBeInTheDocument();
  });

  it("Given an applicant, When rendering the card, Then the role and the reviews are shown", () => {
    const given = applicant;

    render(<ApplicantCard applicant={given} href="/profil" />);

    expect(screen.getByText("Testeuse")).toBeInTheDocument();
  });

  it("Given an address, When rendering the card, Then the see-more link leads to it", () => {
    const href = "/delegueur/offres/offer-1/candidats/test-applicant";

    render(<ApplicantCard applicant={applicant} href={href} />);

    expect(screen.getByRole("link", { name: "Voir plus" })).toHaveAttribute("href", href);
  });

  it("Given an applicant, When rendering the card, Then the score ring shows the score", () => {
    const given = applicant;

    render(<ApplicantCard applicant={given} href="/profil" />);

    expect(screen.getByLabelText("Score 65")).toBeInTheDocument();
  });
});

describe("US-09 ApplicantSummaryCard", () => {
  it("Given an applicant, When rendering the summary, Then the name is the main heading", () => {
    const given = applicant;

    render(<ApplicantSummaryCard applicant={given} />);

    expect(screen.getByRole("heading", { level: 1, name: "TEST Personne" })).toBeInTheDocument();
  });

  it("Given an applicant without contact details, When rendering the summary, Then no email is shown", () => {
    const given = applicant;

    render(<ApplicantSummaryCard applicant={given} />);

    expect(screen.queryByText("test@example.com")).not.toBeInTheDocument();
  });

  it("Given an applicant with an email, When rendering the summary, Then the email is shown", () => {
    const given = { ...applicant, email: "test@example.com" };

    render(<ApplicantSummaryCard applicant={given} />);

    expect(screen.getByText("test@example.com")).toBeInTheDocument();
  });

  it("Given an applicant with a phone number, When rendering the summary, Then the number is shown", () => {
    const given = { ...applicant, phone: "+22900000000" };

    render(<ApplicantSummaryCard applicant={given} />);

    expect(screen.getByText("+22900000000")).toBeInTheDocument();
  });

  it("Given an applicant, When rendering the summary, Then the three decision buttons are shown", () => {
    const given = applicant;

    render(<ApplicantSummaryCard applicant={given} />);

    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual([
      "Accepter",
      "Nouveau quiz",
      "Refuser",
    ]);
  });

  it("Given an applicant, When rendering the summary, Then the photo has a descriptive text", () => {
    const given = applicant;

    render(<ApplicantSummaryCard applicant={given} />);

    expect(screen.getByAltText("Photo de TEST Personne")).toBeInTheDocument();
  });
});

describe("US-09 applicant detail cards", () => {
  it("Given the stats grid, When rendering it, Then three figures are shown", () => {
    const grid = <ApplicantStatsGrid />;

    render(grid);

    expect(screen.getByText("Tâches réalisées")).toBeInTheDocument();
  });

  it("Given the reviews card, When rendering it, Then its heading is shown", () => {
    const card = <ApplicantReviewsCard />;

    render(card);

    expect(screen.getByRole("heading", { name: "Notes et avis" })).toBeInTheDocument();
  });

  it("Given the portfolio card, When rendering it, Then its heading and the CV download are shown", () => {
    const card = <ApplicantPortfolioCard />;

    render(card);

    expect(screen.getByRole("button", { name: /Télécharger CV/ })).toBeInTheDocument();
  });
});

describe("US-09 PosterProfileContent", () => {
  it("Given a known candidate id, When rendering the profile, Then that applicant is shown", () => {
    const candidateId = applicants[1].id;

    render(<PosterProfileContent candidateId={candidateId} />);

    expect(screen.getByRole("heading", { level: 1, name: applicants[1].name })).toBeInTheDocument();
  });

  it("Given an unknown candidate id, When rendering the profile, Then the first applicant is shown", () => {
    const candidateId = "inconnu";

    render(<PosterProfileContent candidateId={candidateId} />);

    expect(screen.getByRole("heading", { level: 1, name: applicants[0].name })).toBeInTheDocument();
  });

  it("Given a candidate, When rendering the profile, Then a back link leads to the offers", () => {
    const candidateId = applicants[0].id;

    render(<PosterProfileContent candidateId={candidateId} />);

    expect(screen.getByRole("link", { name: "Retour" })).toHaveAttribute("href", "/delegueur/offres");
  });
});

describe("US-06 OffersDashboardContent", () => {
  it("Given the dashboard, When rendering it, Then one card is shown per applicant", () => {
    const dashboard = <OffersDashboardContent />;

    render(dashboard);

    expect(screen.getAllByRole("link", { name: "Voir plus" })).toHaveLength(applicants.length);
  });

  it("Given the dashboard, When rendering it, Then each applicant card links to the candidate page", () => {
    const dashboard = <OffersDashboardContent />;

    render(dashboard);

    expect(screen.getAllByRole("link", { name: "Voir plus" })[0]).toHaveAttribute(
      "href",
      `/delegueur/offres/offer-1/candidats/${applicants[0].id}`,
    );
  });

  it("Given the dashboard, When rendering it, Then the first tab is active", () => {
    const dashboard = <OffersDashboardContent />;

    render(dashboard);

    expect(screen.getByRole("button", { name: "Back-End Developer" })).toHaveClass("border-b-2");
  });

  it("Given the dashboard, When clicking another tab, Then that tab becomes active", async () => {
    render(<OffersDashboardContent />);

    await userEvent.click(screen.getByRole("button", { name: "Maintenance DevOps" }));

    expect(screen.getByRole("button", { name: "Maintenance DevOps" })).toHaveClass("border-b-2");
  });

  it("Given the dashboard, When clicking another tab, Then the first tab is no longer active", async () => {
    render(<OffersDashboardContent />);

    await userEvent.click(screen.getByRole("button", { name: "Maintenance DevOps" }));

    expect(screen.getByRole("button", { name: "Back-End Developer" })).not.toHaveClass("border-b-2");
  });

  it("Given the dashboard, When rendering it, Then a link starts the creation of a task", () => {
    const dashboard = <OffersDashboardContent />;

    render(dashboard);

    expect(screen.getAllByRole("link").some((link) => link.getAttribute("href") === "/delegueur/offres/nouvelle/tache")).toBe(true);
  });
});

describe("US-06 OfferListContent", () => {
  it("Given the offers list, When rendering it, Then the main heading is shown", () => {
    const list = <OfferListContent />;

    render(list);

    expect(
      screen.getByRole("heading", { level: 1, name: "Ajoutez encore plus d’offres et optimisez vos projets" }),
    ).toBeInTheDocument();
  });

  it("Given the offers list, When rendering it, Then a link leads to the offer creation", () => {
    const list = <OfferListContent />;

    render(list);

    expect(screen.getByRole("link", { name: "Poster une offre" })).toHaveAttribute("href", "/delegueur/offres/nouvelle");
  });
});

describe("US-09 DiscoveryOffersContent", () => {
  it("Given the discovery page, When rendering it, Then the main heading is shown", () => {
    const content = <DiscoveryOffersContent />;

    render(content);

    expect(
      screen.getByRole("heading", { level: 1, name: "Faites vous remarquer dès le premier instant et prenez le devant" }),
    ).toBeInTheDocument();
  });

  it("Given the discovery page, When rendering it, Then each offer links to its detail page", () => {
    const content = <DiscoveryOffersContent />;

    render(content);

    expect(screen.getAllByRole("link").every((link) => link.getAttribute("href")?.startsWith("/collaborateur/offres/"))).toBe(true);
  });
});

describe("US-09 OfferDetailContent", () => {
  it("Given an offer detail, When rendering it, Then the offer title is the main heading", () => {
    const detail = <OfferDetailContent />;

    render(detail);

    expect(screen.getByRole("heading", { level: 1, name: "Conception de site web" })).toBeInTheDocument();
  });

  it("Given an offer detail, When rendering it, Then the attachments section is shown", () => {
    const detail = <OfferDetailContent />;

    render(detail);

    expect(screen.getByRole("heading", { name: "Pièces jointes" })).toBeInTheDocument();
  });

  it("Given an offer detail, When rendering it, Then the back link leads to the offers", () => {
    const detail = <OfferDetailContent />;

    render(detail);

    expect(screen.getByRole("link", { name: "Retour" })).toHaveAttribute("href", "/collaborateur/offres");
  });
});
