import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const mockFetchSporeCreations = vi.fn();
const mockFetchSporeAssetById = vi.fn();
vi.mock("../api/spore.ts", () => ({
  fetchSporeCreations: (...args: unknown[]) => mockFetchSporeCreations(...args),
  fetchSporeAssetById: (...args: unknown[]) => mockFetchSporeAssetById(...args),
  mapSporeAssetToCreation: (...args: unknown[]) => args[0],
}));

import {
  loadAllCreations,
  resetAllCreationsCache,
  MOCK_CREATIONS,
} from "../api/creations.ts";
import { fetchSporeAssetById } from "../api/spore.ts";

const creation = (id: string, name: string) => ({
  id,
  name,
  author: "author",
  type: "creature" as const,
  stage: "creature" as const,
  popularity: 1,
  rating: 1,
  featured: false,
  screenshots: true,
  requires: [],
  tags: [],
  imageUrl: null,
});

beforeEach(() => {
  vi.restoreAllMocks();
  mockFetchSporeCreations.mockReset();
  mockFetchSporeAssetById.mockReset();
  resetAllCreationsCache();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("loadAllCreations", () => {
  it("concatenates pages until a short page", async () => {
    mockFetchSporeCreations
      .mockResolvedValueOnce({
        creations: Array.from({ length: 500 }, (_, i) => creation(String(i), `C${i}`)),
        error: null,
      })
      .mockResolvedValueOnce({
        creations: [creation("500", "Last")],
        error: null,
      });

    const all = await loadAllCreations("NEWEST");
    expect(all).toHaveLength(501);
    expect(all[0].name).toBe("C0");
    expect(all[500].name).toBe("Last");
    expect(mockFetchSporeCreations).toHaveBeenCalledTimes(2);
    expect(mockFetchSporeCreations).toHaveBeenNthCalledWith(2, {
      viewType: "NEWEST",
      startIndex: 500,
      length: 500,
      signal: undefined,
    });
  });

  it("stops at the fetch cap", async () => {
    mockFetchSporeCreations.mockResolvedValue({
      creations: Array.from({ length: 500 }, (_, i) => creation(String(i), `C${i}`)),
      error: null,
    });

    const all = await loadAllCreations("NEWEST");
    expect(all).toHaveLength(2000);
    expect(mockFetchSporeCreations).toHaveBeenCalledTimes(4);
  });

  it("falls back to mock when the API errors", async () => {
    mockFetchSporeCreations.mockResolvedValue({ creations: [], error: "boom" });
    const all = await loadAllCreations("NEWEST");
    expect(all).toBe(MOCK_CREATIONS);
  });

  it("returns an empty list (not mock) when the API succeeds but is empty", async () => {
    mockFetchSporeCreations.mockResolvedValue({ creations: [], error: null });
    const all = await loadAllCreations("NEWEST");
    expect(all).toEqual([]);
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