import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { loadCreations } from "../api/creations.ts";

const STORAGE_KEY = "spore-creations:v1";

function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}

beforeEach(() => {
  clearStorage();
});

afterEach(() => {
  clearStorage();
  vi.restoreAllMocks();
});

describe("loadCreations", () => {
  it("returns mock creations and caches them", async () => {
    const result = await loadCreations();
    expect(result.cached).toBe(false);
    expect(result.creations.length).toBeGreaterThan(0);
    expect(result.error).toBeNull();
    expect(result.total).toBe(result.creations.length);

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw!);
    expect(Array.isArray(parsed.creations)).toBe(true);
    expect(typeof parsed.fetchedAt).toBe("number");
  });

  it("returns cached data within TTL", async () => {
    const first = await loadCreations();
    expect(first.cached).toBe(false);

    const second = await loadCreations();
    expect(second.cached).toBe(true);
    expect(second.fetchedAt).toBe(first.fetchedAt);
  });

  it("refetches when force is true", async () => {
    await loadCreations();
    const second = await loadCreations({ force: true });
    expect(second.cached).toBe(false);
  });
});
