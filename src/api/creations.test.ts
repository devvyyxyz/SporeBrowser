import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const STORAGE_KEY = "spore-creations:v1";

function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}

const mockFetchSporeCreations = vi.fn();
vi.mock("../api/spore.ts", () => ({
  fetchSporeCreations: (...args: unknown[]) => mockFetchSporeCreations(...args),
}));

import { loadCreations } from "../api/creations.ts";
import { fetchSporeCreations } from "../api/spore.ts";

beforeEach(() => {
  clearStorage();
  vi.restoreAllMocks();
  mockFetchSporeCreations.mockReset();
});

afterEach(() => {
  clearStorage();
  vi.restoreAllMocks();
});

describe("loadCreations", () => {
  it("fetches from Spore API and caches results", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: [
        { id: "1", name: "Test Creation", author: "TestAuthor", type: "creature", stage: "creature", popularity: 100, rating: 4.5, featured: true, screenshots: true, requires: [], imageUrl: "http://example.com/thumb.png" },
      ],
      error: null,
    });

    const result = await loadCreations();
    expect(result.cached).toBe(false);
    expect(result.creations.length).toBe(1);
    expect(result.creations[0].id).toBe("1");
    expect(result.error).toBeNull();

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw!);
    expect(Array.isArray(parsed.creations)).toBe(true);
    expect(typeof parsed.fetchedAt).toBe("number");
  });

  it("falls back to mock data when Spore API fails", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: [],
      error: "Spore API request failed (503).",
    });

    const result = await loadCreations();
    expect(result.cached).toBe(false);
    expect(result.creations.length).toBeGreaterThan(0);
    expect(result.error).toBe("Spore API request failed (503).");
    expect(result.total).toBe(result.creations.length);
  });

  it("returns cached data within TTL", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: [{ id: "1", name: "Cached", author: "Author", type: "creature", stage: "creature", popularity: 50, rating: 4.0, featured: false, screenshots: true, requires: [], imageUrl: null }],
      error: null,
    });

    const first = await loadCreations();
    expect(first.cached).toBe(false);

    mockFetchSporeCreations.mockClear();
    const second = await loadCreations();
    expect(second.cached).toBe(true);
    expect(second.fetchedAt).toBe(first.fetchedAt);
    expect(mockFetchSporeCreations).not.toHaveBeenCalled();
  });

  it("refetches when force is true", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: [{ id: "1", name: "Fresh", author: "Author", type: "creature", stage: "creature", popularity: 50, rating: 4.0, featured: false, screenshots: true, requires: [], imageUrl: null }],
      error: null,
    });

    await loadCreations();
    const second = await loadCreations({ force: true });
    expect(second.cached).toBe(false);
    expect(mockFetchSporeCreations).toHaveBeenCalledTimes(2);
  });
});
