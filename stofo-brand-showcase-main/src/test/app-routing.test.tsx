import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches separate routes for About, Careers, and Projects", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/about").at(-1)?.routeId).toBe("/about");
    expect(router.matchRoutes("/careers").at(-1)?.routeId).toBe("/careers");
    expect(router.matchRoutes("/career").at(-1)?.routeId).toBe("/career");
    expect(router.matchRoutes("/projects").at(-1)?.routeId).toBe("/projects");
  });

  it("does not match removed Services and Innovation routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/services").at(-1)?.routeId).toBe(rootRouteId);
    expect(router.matchRoutes("/innovation").at(-1)?.routeId).toBe(rootRouteId);
  });
});
