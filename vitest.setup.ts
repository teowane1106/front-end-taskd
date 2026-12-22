import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Retire les composants affichés par un test avant de passer au suivant.
afterEach(() => {
  cleanup();
});
