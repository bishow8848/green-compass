import { beforeEach, describe, expect, it, vi } from "vitest";

const { findMany } = vi.hoisted(() => ({ findMany: vi.fn() }));
vi.mock("@/lib/prisma", () => ({ prisma: { legacyRedirect: { findMany } } }));

const rows = [{ oldPath: "/treks/old-trek", newPath: "/treks/new-trek", permanent: true }];
const moved = { newPath: "/treks/new-trek", permanent: true };

describe("legacy redirects", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
    findMany.mockReset();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("lets the proxy go ahead when the first load is slow, but makes a page wait for it", async () => {
    findMany.mockImplementation(() => new Promise((resolve) => setTimeout(() => resolve(rows), 5_000)));
    const { getLegacyRedirectMap, findLegacyRedirect } = await import("@/lib/legacy-redirects");

    const proxy = getLegacyRedirectMap();
    const page = findLegacyRedirect("/treks/old-trek");
    await vi.advanceTimersByTimeAsync(2_000);
    expect(await proxy).toEqual({});
    await vi.advanceTimersByTimeAsync(3_000);
    expect(await page).toEqual(moved);
    expect(findMany).toHaveBeenCalledTimes(1);
  });

  it("throws rather than report no redirect when the map can't be loaded", async () => {
    findMany.mockRejectedValue(new Error("database down"));
    const { findLegacyRedirect } = await import("@/lib/legacy-redirects");
    await expect(findLegacyRedirect("/treks/old-trek")).rejects.toThrow("database down");
  });

  it("reloads an expired map, and falls back to it when that fails", async () => {
    findMany.mockResolvedValueOnce([]).mockResolvedValueOnce(rows).mockRejectedValue(new Error("database down"));
    const { findLegacyRedirect } = await import("@/lib/legacy-redirects");

    expect(await findLegacyRedirect("/treks/old-trek")).toBeUndefined();
    vi.advanceTimersByTime(61_000);
    expect(await findLegacyRedirect("/treks/old-trek")).toEqual(moved);
    vi.advanceTimersByTime(61_000);
    expect(await findLegacyRedirect("/treks/old-trek")).toEqual(moved);
  });
});
