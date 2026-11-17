import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { RouterProvider } from "@tanstack/react-router";

afterEach(() => cleanup());

describe("/privacy route", () => {
  it("matches /privacy route instead of falling back to not-found", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    const matches = router.matchRoutes("/privacy");
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("renders the Privacy Policy heading", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    await router.navigate({ to: "/privacy" });
    await router.load();

    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { level: 1, name: /privacy policy/i }),
    ).toBeInTheDocument();
  });

  it("renders the key policy sections", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    await router.navigate({ to: "/privacy" });
    await router.load();

    render(<RouterProvider router={router} />);

    // Each heading appears in both the TOC and the article body — use getAllByText
    expect(screen.getAllByText(/local data storage/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/command bar and external services/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/analytics and telemetry/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/data retention and deletion/i).length).toBeGreaterThan(0);
  });

  it("renders a back-to-home link", async () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    await router.navigate({ to: "/privacy" });
    await router.load();

    render(<RouterProvider router={router} />);

    const backLinks = screen.getAllByRole("link", { name: /back to home/i });
    expect(backLinks.length).toBeGreaterThan(0);
  });
});
