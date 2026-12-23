import type { Creation, CreationsPageResult } from "./types.ts";
import { fetchSporeCreations } from "./spore.ts";

const CACHE_KEY = "spore-creations:v1";
const CACHE_TTL = 10 * 60 * 1000;

const MOCK_CREATIONS: Creation[] = [
  { id: "gloopasaur", name: "Gloopasaur", author: "MossKing", type: "creature", stage: "creature", popularity: 312, rating: 4.6, featured: true, screenshots: true, requires: [] },
  { id: "sky-barge", name: "Sky Barge", author: "tinfoil_tom", type: "vehicle", stage: "civilization", popularity: 248, rating: 4.3, featured: false, screenshots: true, requires: ["Galactic Adventures"] },
  { id: "bubble-hall", name: "Bubble Hall", author: "Nettle", type: "building", stage: "tribe", popularity: 186, rating: 4.8, featured: true, screenshots: false, requires: [] },
  { id: "snapjaw", name: "Snapjaw", author: "vex", type: "creature", stage: "cell", popularity: 402, rating: 4.1, featured: false, screenshots: true, requires: ["Bot Parts Pack"] },
  { id: "mud-crawler", name: "Mud Crawler", author: "oddbod", type: "vehicle", stage: "creature", popularity: 154, rating: 3.9, featured: false, screenshots: false, requires: [] },
  { id: "spire-of-yum", name: "Spire of Yum", author: "Pip", type: "building", stage: "space", popularity: 98, rating: 4.9, featured: true, screenshots: true, requires: ["Galactic Adventures", "Creepy & Cute Parts Pack"] },
  { id: "fire-drake", name: "Fire Drake", author: "ember", type: "creature", stage: "creature", popularity: 270, rating: 4.4, featured: false, screenshots: true, requires: [] },
  { id: "hydro-city", name: "Hydro City", author: "aqua", type: "building", stage: "civilization", popularity: 190, rating: 4.2, featured: false, screenshots: false, requires: [] },
  { id: "star-rover", name: "Star Rover", author: "comet", type: "vehicle", stage: "space", popularity: 330, rating: 4.7, featured: true, screenshots: true, requires: ["Galactic Adventures"] },
  { id: "tribe-totem", name: "Tribe Totem", author: "eldritch", type: "building", stage: "tribe", popularity: 110, rating: 3.7, featured: false, screenshots: true, requires: [] },
];

function readCreationsCache(): { creations: Creation[]; fetchedAt: number } | null {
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

function writeCreationsCache(creations: Creation[], fetchedAt: number): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ creations, fetchedAt }));
  } catch {
    return;
  }
}

export async function loadCreations({ force = false }: { force?: boolean } = {}): Promise<CreationsPageResult> {
  if (!force) {
    const cached = readCreationsCache();
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
      return {
        creations: cached.creations,
        fetchedAt: cached.fetchedAt,
        cached: true,
        total: cached.creations.length,
        error: null,
      };
    }
  }

  const fetchedAt = Date.now();

  const spore = await fetchSporeCreations({ viewType: "FEATURED", length: 16 });
  if (spore.error === null && spore.creations.length > 0) {
    writeCreationsCache(spore.creations, fetchedAt);
    return {
      creations: spore.creations,
      fetchedAt,
      cached: false,
      total: spore.creations.length,
      error: null,
    };
  }

  writeCreationsCache(MOCK_CREATIONS, fetchedAt);
  return {
    creations: MOCK_CREATIONS,
    fetchedAt,
    cached: false,
    total: MOCK_CREATIONS.length,
    error: spore.error ?? null,
  };
}

export { MOCK_CREATIONS };
