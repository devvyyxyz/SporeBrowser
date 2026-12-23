import type { Creation } from "./types.ts";
import { fetchSporeCreations } from "./spore.ts";

const MOCK_CREATIONS: Creation[] = [
  { id: "gloopasaur", name: "Gloopasaur", author: "MossKing", type: "creature", stage: "creature", popularity: 312, rating: 4.6, featured: true, screenshots: true, requires: [], tags: [], description: null },
  { id: "sky-barge", name: "Sky Barge", author: "tinfoil_tom", type: "vehicle", stage: "civilization", popularity: 248, rating: 4.3, featured: false, screenshots: true, requires: ["Galactic Adventures"], tags: [], description: null },
  { id: "bubble-hall", name: "Bubble Hall", author: "Nettle", type: "building", stage: "tribe", popularity: 186, rating: 4.8, featured: true, screenshots: false, requires: [], tags: [], description: null },
  { id: "snapjaw", name: "Snapjaw", author: "vex", type: "creature", stage: "cell", popularity: 402, rating: 4.1, featured: false, screenshots: true, requires: ["Bot Parts Pack"], tags: [], description: null },
  { id: "mud-crawler", name: "Mud Crawler", author: "oddbod", type: "vehicle", stage: "creature", popularity: 154, rating: 3.9, featured: false, screenshots: false, requires: ["Insect Limbs DLC"], tags: [], description: null },
  { id: "spire-of-yum", name: "Spire of Yum", author: "Pip", type: "building", stage: "space", popularity: 98, rating: 4.9, featured: true, screenshots: true, requires: ["Galactic Adventures", "Creepy & Cute Parts Pack"], tags: [], description: null },
  { id: "fire-drake", name: "Fire Drake", author: "ember", type: "creature", stage: "creature", popularity: 270, rating: 4.4, featured: false, screenshots: true, requires: [], tags: [], description: null },
  { id: "hydro-city", name: "Hydro City", author: "aqua", type: "building", stage: "civilization", popularity: 190, rating: 4.2, featured: false, screenshots: false, requires: ["Base Game"], tags: [], description: null },
  { id: "star-rover", name: "Star Rover", author: "comet", type: "vehicle", stage: "space", popularity: 330, rating: 4.7, featured: true, screenshots: true, requires: ["Galactic Adventures"], tags: [], description: null },
  { id: "tribe-totem", name: "Tribe Totem", author: "eldritch", type: "building", stage: "tribe", popularity: 110, rating: 3.7, featured: false, screenshots: true, requires: [], tags: [], description: null },
];

const ALL_FETCH_WINDOW = 500;
const ALL_FETCH_MAX = 2000;
const allCache = new Map<string, Creation[]>();

export async function loadAllCreations(viewType = "NEWEST"): Promise<Creation[]> {
  const cached = allCache.get(viewType);
  if (cached) return cached;

  const all: Creation[] = [];
  let failed = false;
  let startIndex = 0;
  try {
    while (all.length < ALL_FETCH_MAX) {
      const page = await fetchSporeCreations({ viewType: viewType as any, startIndex, length: ALL_FETCH_WINDOW });
      if (page.error !== null) {
        failed = true;
        break;
      }
      if (page.creations.length === 0) break;
      all.push(...page.creations);
      if (page.creations.length < ALL_FETCH_WINDOW) break;
      startIndex += ALL_FETCH_WINDOW;
    }
  } catch {
    failed = true;
  }

  if (all.length === 0 && failed) {
    allCache.set(viewType, MOCK_CREATIONS);
    return MOCK_CREATIONS;
  }

  allCache.set(viewType, all);
  return all;
}

export function resetAllCreationsCache(): void {
  allCache.clear();
}

export { MOCK_CREATIONS };
