import { GET } from "./route";

describe("TECH-01 health route", () => {
  it("Given a running site, When requesting the health status, Then the answer is 200", () => {
    const route = GET;

    const response = route();

    expect(response.status).toBe(200);
  });

  it("Given a running site, When requesting the health status, Then the body says ok", async () => {
    const route = GET;

    const response = route();

    expect(await response.json()).toEqual({ status: "ok" });
  });
});
