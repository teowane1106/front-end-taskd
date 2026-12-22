import { afterEach, beforeEach, vi } from "vitest";

import { login, register, type RegisterData } from "./authServices";

const form: RegisterData = {
  last_name: "Lovelace",
  first_name: "Ada",
  profession: "Engineer",
  phone_number: "+22912345678",
  email: "ada@example.com",
  password: "Password1",
  accept_cgu: true,
  account_type: "collaborator",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

beforeEach(() => {
  // Les messages d'erreur du service ne doivent pas polluer le rapport des tests.
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("US-04 register service", () => {
  it("Given a registration form, When registering, Then the form is posted as JSON to /auth/register", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ message: "ok" }));
    vi.stubGlobal("fetch", fetchMock);

    await register(form);

    expect(fetchMock).toHaveBeenCalledWith("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  });

  it("Given an accepted registration, When registering, Then the server answer is returned", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ message: "Compte créé" })));

    const result = await register(form);

    expect(result).toEqual({ message: "Compte créé" });
  });

  it("Given a refusal with a message, When registering, Then that message is raised", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "Email déjà utilisé" }, 409)),
    );

    const attempt = register(form);

    await expect(attempt).rejects.toThrow("Email déjà utilisé");
  });

  it("Given a refusal with a detail only, When registering, Then the detail is raised", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ detail: "Trop de demandes" }, 429)));

    const attempt = register(form);

    await expect(attempt).rejects.toThrow("Trop de demandes");
  });

  it("Given a refusal with an empty JSON body, When registering, Then the default message is raised", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({}, 400)));

    const attempt = register(form);

    await expect(attempt).rejects.toThrow("L'inscription a échoué.");
  });

  it("Given a refusal that is not JSON, When registering, Then the default message is raised", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Bad gateway", { status: 502 })));

    const attempt = register(form);

    await expect(attempt).rejects.toThrow("L'inscription a échoué.");
  });
});

describe("US-05 login service", () => {
  it("Given credentials, When logging in, Then they are posted as JSON to /auth/login", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ sessionToken: "abc" }));
    vi.stubGlobal("fetch", fetchMock);
    const credentials = { email: "ada@example.com", password: "Password1" };

    await login(credentials);

    expect(fetchMock).toHaveBeenCalledWith("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
  });

  it("Given accepted credentials, When logging in, Then the server answer is returned", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ sessionToken: "abc" })));

    const result = await login({ email: "ada@example.com", password: "Password1" });

    expect(result).toEqual({ sessionToken: "abc" });
  });

  it("Given refused credentials, When logging in, Then a failure message is raised", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({}, 401)));

    const attempt = login({ email: "ada@example.com", password: "wrong" });

    await expect(attempt).rejects.toThrow("La connexion a échoué.");
  });
});
