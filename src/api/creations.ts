import type { Creation, CreationsPageResult } from "./types.ts";
import { fetchSporeCreations } from "./spore.ts";

const CACHE_KEY = "spore-creations:v1";
const CACHE_TTL = 30 * 60 * 1000;

const MOCK_CREATIONS: Creation[] = [
  { id: "gloopasaur", name: "Gloopasaur", author: "MossKing", type: "creature", stage: "creature", popularity: 312, rating: 4.6, featured: true, screenshots: true, requires: [], tags: [], description: null },
  { id: "sky-barge", name: "Sky Barge", author: "tinfoil_tom", type: "vehicle", stage: "civilization", popularity: 248, rating: 4.3, featured: false, screenshots: true, requires: ["Galactic Adventures"], tags: [], description: null },
  { id: "bubble-hall", name: "Bubble Hall", author: "Nettle", type: "building", stage: "tribe", popularity: 186, rating: 4.8, featured: true, screenshots: false, requires: [], tags: [], description: null },
  { id: "snapjaw", name: "Snapjaw", author: "vex", type: "creature", stage: "cell", popularity: 402, rating: 4.1, featured: false, screenshots: true, requires: ["Bot Parts Pack"], tags: [], description: null },
  { id: "mud-crawler", name: "Mud Crawler", author: "oddbod", type: "vehicle", stage: "creature", popularity: 154, rating: 3.9, featured: false, screenshots: false, requires: [], tags: [], description: null },
  { id: "spire-of-yum", name: "Spire of Yum", author: "Pip", type: "building", stage: "space", popularity: 98, rating: 4.9, featured: true, screenshots: true, requires: ["Galactic Adventures", "Creepy & Cute Parts Pack"], tags: [], description: null },
  { id: "fire-drake", name: "Fire Drake", author: "ember", type: "creature", stage: "creature", popularity: 270, rating: 4.4, featured: false, screenshots: true, requires: [], tags: [], description: null },
  { id: "hydro-city", name: "Hydro City", author: "aqua", type: "building", stage: "civilization", popularity: 190, rating: 4.2, featured: false, screenshots: false, requires: [], tags: [], description: null },
  { id: "star-rover", name: "Star Rover", author: "comet", type: "vehicle", stage: "space", popularity: 330, rating: 4.7, featured: true, screenshots: true, requires: ["Galactic Adventures"], tags: [], description: null },
  { id: "tribe-totem", name: "Tribe Totem", author: "eldritch", type: "building", stage: "tribe", popularity: 110, rating: 3.7, featured: false, screenshots: true, requires: [], tags: [], description: null },
];

function readCreationsCache(): { creations: Creation[]; fetchedAt: number; page?: number; perPage?: number } | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.creations) || typeof data.fetchedAt !== "number") return null;
    return data;
  } catch {
    return null;
  }
}

function writeCreationsCache(
  creations: Creation[],
  fetchedAt: number,
  page?: number,
  perPage?: number,
): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ creations, fetchedAt, page, perPage }));
  } catch {
    return;
  }
}

export async function loadCreations({
  force = false,
  viewType = "FEATURED",
  startIndex = 0,
  length = 16,
  page = 1,
}: {
  force?: boolean;
  viewType?: string;
  startIndex?: number;
  length?: number;
  page?: number;
} = {}): Promise<CreationsPageResult> {
  if (!force) {
    const cached = readCreationsCache();
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
      return {
        creations: cached.creations,
        fetchedAt: cached.fetchedAt,
        cached: true,
        total: cached.creations.length,
        page: cached.page ?? 1,
        perPage: cached.perPage ?? cached.creations.length,
        totalPages: Math.ceil(cached.creations.length / (cached.perPage ?? cached.creations.length)),
        error: null,
      };
    }
  }

  const fetchedAt = Date.now();

  const spore = await fetchSporeCreations({ viewType: viewType as any, startIndex, length });
  if (spore.error === null && spore.creations.length > 0) {
    const perPage = length;
    const totalPages = Math.ceil(spore.creations.length / perPage);
    const result: CreationsPageResult = {
      creations: spore.creations,
      fetchedAt,
      cached: false,
      total: spore.creations.length,
      page,
      perPage,
      totalPages,
      error: null,
    };
    writeCreationsCache(spore.creations, fetchedAt, page, perPage);
    return result;
  }

  const perPage = MOCK_CREATIONS.length;
  const totalPages = Math.ceil(MOCK_CREATIONS.length / perPage);
  const result: CreationsPageResult = {
    creations: MOCK_CREATIONS,
    fetchedAt,
    cached: false,
    total: MOCK_CREATIONS.length,
    page,
    perPage,
    totalPages,
    error: spore.error ?? null,
  };
  writeCreationsCache(MOCK_CREATIONS, fetchedAt, page, perPage);
  return result;
}

export { MOCK_CREATIONS };
