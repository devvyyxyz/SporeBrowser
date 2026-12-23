import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const STORAGE_KEY = "spore-creations:v1";

function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}

const mockFetchSporeCreations = vi.fn();
const mockFetchSporeAssetById = vi.fn();
vi.mock("../api/spore.ts", () => ({
  fetchSporeCreations: (...args: unknown[]) => mockFetchSporeCreations(...args),
  fetchSporeAssetById: (...args: unknown[]) => mockFetchSporeAssetById(...args),
  mapSporeAssetToCreation: (...args: unknown[]) => args[0],
}));

import { loadCreations } from "../api/creations.ts";
import { fetchSporeCreations, fetchSporeAssetById } from "../api/spore.ts";

beforeEach(() => {
  clearStorage();
  vi.restoreAllMocks();
  mockFetchSporeCreations.mockReset();
  mockFetchSporeAssetById.mockReset();
});

afterEach(() => {
  clearStorage();
  vi.restoreAllMocks();
});

describe("loadCreations", () => {
  it("fetches from Spore API with pagination params and caches results", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: [
        { id: "1", name: "Test Creation", author: "TestAuthor", type: "creature", stage: "creature", popularity: 100, rating: 4.5, featured: true, screenshots: true, requires: [], tags: [], imageUrl: "http://example.com/thumb.png" },
      ],
      error: null,
    });

    const result = await loadCreations({ viewType: "NEWEST", startIndex: 0, length: 5, page: 2 });
    expect(mockFetchSporeCreations).toHaveBeenCalledWith({ viewType: "NEWEST", startIndex: 0, length: 5, signal: undefined });
    expect(result.cached).toBe(false);
    expect(result.creations.length).toBe(1);
    expect(result.page).toBe(2);
    expect(result.perPage).toBe(5);
    expect(result.totalPages).toBe(1);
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
    expect(result.page).toBe(1);
    expect(result.totalPages).toBe(1);
  });

  it("returns cached data within TTL", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: [{ id: "1", name: "Cached", author: "Author", type: "creature", stage: "creature", popularity: 50, rating: 4.0, featured: false, screenshots: true, requires: [], tags: [], imageUrl: null }],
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
      creations: [{ id: "1", name: "Fresh", author: "Author", type: "creature", stage: "creature", popularity: 50, rating: 4.0, featured: false, screenshots: true, requires: [], tags: [], imageUrl: null }],
      error: null,
    });

    await loadCreations();
    const second = await loadCreations({ force: true });
    expect(second.cached).toBe(false);
    expect(mockFetchSporeCreations).toHaveBeenCalledTimes(2);
  });
});

describe("fetchSporeAssetById", () => {
  it("returns a single asset by id", async () => {
    mockFetchSporeAssetById.mockResolvedValue({
      asset: {
        id: "501125203656",
        name: "Abaoth",
        author: "dragonmaker94",
        type: "CREATURE",
        rating: "5.18",
        created: "2026-10-30 20:02:05.405",
        description: "A spirit that devours the forgotten.",
        thumb: "http://example.com/thumb.png",
        image: "http://example.com/image_lrg.png",
        tags: "halloween2026",
        parent: null,
        subtype: "0x9ea3031a",
      },
      error: null,
    });

    const result = await fetchSporeAssetById({ assetId: "501125203656" });
    expect(mockFetchSporeAssetById).toHaveBeenCalledWith({ assetId: "501125203656", signal: undefined });
    expect(result.asset?.id).toBe("501125203656");
    expect(result.asset?.name).toBe("Abaoth");
    expect(result.error).toBeNull();
  });

  it("returns error when asset not found", async () => {
    mockFetchSporeAssetById.mockResolvedValue({
      asset: null,
      error: "Spore API request failed (404).",
    });

    const result = await fetchSporeAssetById({ assetId: "000000000000" });
    expect(result.asset).toBeNull();
    expect(result.error).toBe("Spore API request failed (404).");
  });
});
