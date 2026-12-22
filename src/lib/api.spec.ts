import { afterEach, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("TECH-02 apiFetch", () => {
  it("Given an API address, When calling a path, Then the request goes to the address followed by the path", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "http://api.test/api/v1");
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);
    const { apiFetch } = await import("./api");

    await apiFetch("/auth/login", { method: "POST" });

    expect(fetchMock).toHaveBeenCalledWith("http://api.test/api/v1/auth/login", {
      method: "POST",
    });
  });

  it("Given no API address, When calling a path, Then the path is used on its own", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", undefined);
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}"));
    vi.stubGlobal("fetch", fetchMock);
    const { apiFetch } = await import("./api");

    await apiFetch("/offers/my-offers");

    expect(fetchMock).toHaveBeenCalledWith("/offers/my-offers", undefined);
  });
});

describe("TECH-02 ROLES", () => {
  it("Given the roles constant, When reading it, Then both account roles are defined", async () => {
    const { ROLES } = await import("./constants");

    const roles = Object.values(ROLES);

    expect(roles).toEqual(["delegueur", "collaborateur"]);
  });
});
