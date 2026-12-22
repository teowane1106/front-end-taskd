import { afterEach, vi } from "vitest";

import { getMyOffers } from "./offerService";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("US-06 offer service", () => {
  it("Given a delegator, When reading their offers, Then the request goes to /offers/my-offers", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("[]"));
    vi.stubGlobal("fetch", fetchMock);

    await getMyOffers();

    expect(fetchMock).toHaveBeenCalledWith("/offers/my-offers", undefined);
  });

  it("Given an accepted request, When reading the offers, Then the server answer is returned", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response('[{"id":"offer-1"}]')));

    const result = await getMyOffers();

    expect(result).toEqual([{ id: "offer-1" }]);
  });

  it("Given a refused request, When reading the offers, Then an explicit error is raised", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 401 })));

    const attempt = getMyOffers();

    await expect(attempt).rejects.toThrow("Impossible de récupérer les offres");
  });
});
