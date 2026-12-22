import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import AttachmentsContent from "./AttachmentsContent";
import CreateOfferContent from "./CreateOfferContent";
import SkillsContent from "./SkillsContent";
import TaskDetailsContent from "./TaskDetailsContent";
import TaskWizardShell from "./TaskWizardShell";
import TestsContent from "./TestsContent";

describe("US-07 TaskWizardShell", () => {
  const steps = [
    { label: "Tâches", status: "active" as const },
    { label: "Tests", status: "upcoming" as const },
  ];

  it("Given a title, When rendering the shell, Then it is the main heading", () => {
    const title = "Associez une ou plusieurs tâches";

    render(<TaskWizardShell title={title} steps={steps}>Contenu</TaskWizardShell>);

    expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  });

  it("Given two steps, When rendering the shell, Then both labels are listed in the stepper", () => {
    const title = "Titre";

    render(<TaskWizardShell title={title} steps={steps}>Contenu</TaskWizardShell>);

    expect(screen.getAllByRole("listitem").filter((item) => ["Tâches", "Tests"].includes(item.textContent ?? ""))).toHaveLength(2);
  });

  it("Given some content, When rendering the shell, Then the content is shown", () => {
    const content = "Contenu de l'étape";

    render(<TaskWizardShell title="Titre" steps={steps}>{content}</TaskWizardShell>);

    expect(screen.getByText(content)).toBeInTheDocument();
  });

  it("Given the shell, When rendering it, Then the delegate menu entry is the current page", () => {
    const title = "Titre";

    render(<TaskWizardShell title={title} steps={steps}>Contenu</TaskWizardShell>);

    expect(screen.getByRole("link", { name: "Déléguer une tâche" })).toHaveAttribute("aria-current", "page");
  });
});

describe("US-07 CreateOfferContent", () => {
  it("Given the offer step, When rendering it, Then the fields start with the demo values", () => {
    const step = <CreateOfferContent />;

    render(step);

    expect(screen.getByLabelText("Nom de l’offre")).toHaveValue("Conception de site Web");
  });

  it("Given the offer step, When typing a new name, Then the field shows it", async () => {
    render(<CreateOfferContent />);
    await userEvent.clear(screen.getByLabelText("Nom de l’offre"));

    await userEvent.type(screen.getByLabelText("Nom de l’offre"), "Refonte du site");

    expect(screen.getByLabelText("Nom de l’offre")).toHaveValue("Refonte du site");
  });

  it("Given the offer step, When typing a new minimum budget, Then the field shows it", async () => {
    render(<CreateOfferContent />);
    await userEvent.clear(screen.getByLabelText("Budget général"));

    await userEvent.type(screen.getByLabelText("Budget général"), "45000");

    expect(screen.getByLabelText("Budget général")).toHaveValue("45000");
  });

  it("Given the offer step, When typing a new maximum budget, Then the field shows it", async () => {
    render(<CreateOfferContent />);
    await userEvent.clear(screen.getByLabelText("Budget général maximum"));

    await userEvent.type(screen.getByLabelText("Budget général maximum"), "90000");

    expect(screen.getByLabelText("Budget général maximum")).toHaveValue("90000");
  });

  it("Given the offer step, When rendering it, Then the Ajouter une tâche link leads to the task step", () => {
    const step = <CreateOfferContent />;

    render(step);

    expect(screen.getByRole("link", { name: "Ajouter une tâche" })).toHaveAttribute(
      "href",
      "/delegueur/offres/nouvelle/tache",
    );
  });
});

describe("US-07 TaskDetailsContent", () => {
  it("Given the task step, When rendering it, Then the three fields are labelled", () => {
    const step = <TaskDetailsContent />;

    render(step);

    expect(
      ["Donnez un nom à la tâche", "Décrivez un peu plus la tâche à faire", "Deadline"].map((label) =>
        screen.getByLabelText(label).tagName,
      ),
    ).toEqual(["INPUT", "TEXTAREA", "INPUT"]);
  });

  it("Given the task step, When rendering it, Then the Suivant link leads to the attachments step", () => {
    const step = <TaskDetailsContent />;

    render(step);

    expect(screen.getByRole("link", { name: "Suivant" })).toHaveAttribute(
      "href",
      "/delegueur/offres/nouvelle/pieces-jointes",
    );
  });

  it("Given the task step, When rendering it, Then the illustration has a descriptive text", () => {
    const step = <TaskDetailsContent />;

    render(step);

    expect(screen.getByAltText("Deux collègues regardant une tablette")).toBeInTheDocument();
  });
});

describe("US-07 AttachmentsContent", () => {
  it("Given the attachments step, When rendering it, Then three demo files are listed", () => {
    const step = <AttachmentsContent />;

    render(step);

    expect(screen.getAllByRole("button", { name: "Supprimer le fichier" })).toHaveLength(3);
  });

  it("Given the attachments step, When rendering it, Then the add button is shown", () => {
    const step = <AttachmentsContent />;

    render(step);

    expect(screen.getByRole("button", { name: "Ajouter un fichier" })).toBeInTheDocument();
  });

  it("Given the attachments step, When rendering it, Then both navigation links are present", () => {
    const step = <AttachmentsContent />;

    render(step);

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/delegueur/offres/nouvelle/tache",
      "/delegueur/offres/nouvelle/competences",
    ]);
  });
});

describe("US-07 SkillsContent", () => {
  it("Given the skills step, When rendering it, Then the two starting skills are shown", () => {
    const step = <SkillsContent />;

    render(step);

    expect(screen.getAllByRole("button", { name: /^Retirer / }).map((button) => button.getAttribute("aria-label"))).toEqual([
      "Retirer Web Design",
      "Retirer UX/UI Design",
    ]);
  });

  it("Given the skills step, When clicking a new suggestion, Then the skill is added", async () => {
    render(<SkillsContent />);

    await userEvent.click(screen.getByRole("button", { name: "Java" }));

    expect(screen.getByRole("button", { name: "Retirer Java" })).toBeInTheDocument();
  });

  it("Given an already chosen skill, When clicking its suggestion again, Then it is not duplicated", async () => {
    render(<SkillsContent />);

    await userEvent.click(screen.getByRole("button", { name: "Web Design" }));

    expect(screen.getAllByRole("button", { name: "Retirer Web Design" })).toHaveLength(1);
  });

  it("Given a chosen skill, When clicking its remove button, Then the skill disappears", async () => {
    render(<SkillsContent />);

    await userEvent.click(screen.getByRole("button", { name: "Retirer UX/UI Design" }));

    expect(screen.queryByRole("button", { name: "Retirer UX/UI Design" })).not.toBeInTheDocument();
  });

  it("Given the skills step, When rendering it, Then both navigation links are present", () => {
    const step = <SkillsContent />;

    render(step);

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/delegueur/offres/nouvelle/pieces-jointes",
      "/delegueur/offres/nouvelle/tests",
    ]);
  });
});

describe("US-07 TestsContent", () => {
  it("Given the tests step, When rendering it, Then the second and fourth answers start as correct", () => {
    const step = <TestsContent />;

    render(step);

    expect(
      [1, 2, 3, 4].map((n) => screen.getByRole("button", { name: `Marquer Réponse ${n} comme correcte` }).className.includes("bg-primary")),
    ).toEqual([false, true, false, true]);
  });

  it("Given an incorrect answer, When clicking its tick, Then it becomes correct", async () => {
    render(<TestsContent />);

    await userEvent.click(screen.getByRole("button", { name: "Marquer Réponse 1 comme correcte" }));

    expect(screen.getByRole("button", { name: "Marquer Réponse 1 comme correcte" })).toHaveClass("bg-primary");
  });

  it("Given a correct answer, When clicking its tick, Then it becomes incorrect again", async () => {
    render(<TestsContent />);

    await userEvent.click(screen.getByRole("button", { name: "Marquer Réponse 2 comme correcte" }));

    expect(screen.getByRole("button", { name: "Marquer Réponse 2 comme correcte" })).not.toHaveClass("bg-primary");
  });

  it("Given the tests step, When clicking a tick, Then the other answers are unchanged", async () => {
    render(<TestsContent />);

    await userEvent.click(screen.getByRole("button", { name: "Marquer Réponse 1 comme correcte" }));

    expect(screen.getByRole("button", { name: "Marquer Réponse 4 comme correcte" })).toHaveClass("bg-primary");
  });

  it("Given the tests step, When rendering it, Then the Terminer link leads to the confirmation", () => {
    const step = <TestsContent />;

    render(step);

    expect(screen.getByRole("link", { name: "Terminer" })).toHaveAttribute(
      "href",
      "/delegueur/offres/nouvelle/confirmation",
    );
  });

  it("Given the tests step, When rendering it, Then the three question tabs are listed", () => {
    const step = <TestsContent />;

    render(step);

    expect(["Question 1", "Question 2", "Question 3"].every((label) => screen.queryByText(label) !== null)).toBe(true);
  });
});
