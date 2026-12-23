import { describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({ unstable_cache: vi.fn() }));

import { nextCacheTag } from "@/lib/redis";

describe("nextCacheTag", () => {
  it("keeps a short key readable", () => {
    expect(nextCacheTag("treks:list")).toMatch(/^mardi-cache:.+:treks:list$/);
  });

  it("keeps long keys within Next's 256 characters, and apart from one another", () => {
    const slugs = Array.from({ length: 8 }, (_, i) => `a-rather-long-article-slug-number-${i}`).join(",");
    const [a, b] = [nextCacheTag(`blog:cards:${slugs},one`), nextCacheTag(`blog:cards:${slugs},two`)];
    expect(a).toHaveLength(256);
    expect(a).not.toBe(b);
    expect(nextCacheTag(`blog:cards:${slugs},one`)).toBe(a);
  });
});
