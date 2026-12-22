import { NextRequest } from "next/server";

import { config, middleware } from "./middleware";

describe("TECH-03 middleware", () => {
  it("Given a request to a protected page, When the middleware runs, Then the request continues", () => {
    const request = new NextRequest("http://localhost/delegueur/offres");

    const response = middleware(request);

    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("Given the matcher, When reading it, Then the private areas are covered", () => {
    const matcher = config.matcher;

    const covered = matcher.filter((path) => path.startsWith("/delegueur") || path.startsWith("/collaborateur"));

    expect(covered).toEqual(["/delegueur/:path*", "/collaborateur/:path*"]);
  });

  it("Given the matcher, When reading it, Then the health route is not covered", () => {
    const matcher = config.matcher;

    const covered = matcher.filter((path) => path.startsWith("/api"));

    expect(covered).toEqual([]);
  });
});
