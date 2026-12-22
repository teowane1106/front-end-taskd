import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { quizQuestion } from "@/data/mock-quiz";
import QuizIntroContent from "./QuizIntroContent";
import QuizQuestionContent from "./QuizQuestionContent";
import QuizResultContent from "./QuizResultContent";

describe("US-10 QuizIntroContent", () => {
  it("Given the quiz introduction, When rendering it, Then the heading is shown", () => {
    const intro = <QuizIntroContent />;

    render(intro);

    expect(screen.getByRole("heading", { level: 1, name: "Quiz test" })).toBeInTheDocument();
  });

  it("Given the quiz introduction, When rendering it, Then the Okay link starts the quiz", () => {
    const intro = <QuizIntroContent />;

    render(intro);

    expect(screen.getByRole("link", { name: "Okay" })).toHaveAttribute("href", "/collaborateur/tests/test-1");
  });
});

describe("US-10 QuizQuestionContent", () => {
  it("Given the question page, When rendering it, Then the question prompt is shown", () => {
    const question = <QuizQuestionContent />;

    render(question);

    expect(screen.getByText(quizQuestion.prompt)).toBeInTheDocument();
  });

  it("Given the question page, When rendering it, Then one button is offered per answer", () => {
    const question = <QuizQuestionContent />;

    render(question);

    expect(screen.getAllByRole("button")).toHaveLength(quizQuestion.options.length);
  });

  it("Given a preselected answer, When rendering the page, Then its tick is highlighted", () => {
    const question = <QuizQuestionContent />;

    render(question);

    expect(screen.getByRole("button", { name: /Port/ }).firstElementChild).toHaveClass("bg-primary");
  });

  it("Given the question page, When choosing another answer, Then its tick becomes highlighted", async () => {
    render(<QuizQuestionContent />);

    await userEvent.click(screen.getByRole("button", { name: /Concentrateur/ }));

    expect(screen.getByRole("button", { name: /Concentrateur/ }).firstElementChild).toHaveClass("bg-primary");
  });

  it("Given the question page, When choosing another answer, Then the previous tick is no longer highlighted", async () => {
    render(<QuizQuestionContent />);

    await userEvent.click(screen.getByRole("button", { name: /Concentrateur/ }));

    expect(screen.getByRole("button", { name: /Port/ }).firstElementChild).not.toHaveClass("bg-primary");
  });

  it("Given the question page, When rendering it, Then the Suivant link leads to the score page", () => {
    const question = <QuizQuestionContent />;

    render(question);

    expect(screen.getByRole("link", { name: "Suivant" })).toHaveAttribute("href", "/collaborateur/tests/test-1/score");
  });
});

describe("US-10 QuizResultContent", () => {
  it("Given the result page, When rendering it, Then the score label is shown", () => {
    const result = <QuizResultContent />;

    render(result);

    expect(screen.getByText("Votre score:")).toBeInTheDocument();
  });

  it("Given the result page, When rendering it, Then the illustration has a descriptive text", () => {
    const result = <QuizResultContent />;

    render(result);

    expect(screen.getByAltText("Couronne de laurier")).toBeInTheDocument();
  });

  it("Given the result page, When rendering it, Then both exit links are offered", () => {
    const result = <QuizResultContent />;

    render(result);

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["/", "/collaborateur/offres"]);
  });
});
