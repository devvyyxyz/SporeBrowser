import type { Creation } from "./types.ts";

const SPORE_VIEW_TYPES = ["TOP_RATED", "TOP_RATED_NEW", "NEWEST", "FEATURED", "MAXIS_MADE", "RANDOM", "CUTE_AND_CREEPY"] as const;
const SPORE_ASSET_TYPES = ["UFO", "CREATURE", "BUILDING", "VEHICLE"] as const;

type SporeViewType = (typeof SPORE_VIEW_TYPES)[number];
type SporeAssetType = (typeof SPORE_ASSET_TYPES)[number];

interface SporeAsset {
  id: string;
  name: string;
  author: string;
  type: string;
  rating: string;
  created: string | null;
  description: string | null;
  thumb: string | null;
  image: string | null;
  tags: string | null;
  parent: string | null;
  subtype: string | null;
}

function sporeApiUrl(path: string): string {
  const useDevProxy = !import.meta.env.VITE_SPORE_API_URL && import.meta.env.DEV;
  const API_BASE = import.meta.env.VITE_SPORE_API_URL ?? (import.meta.env.DEV ? "" : "https://corsproxy.io/?https://www.spore.com");
  const PATH_PREFIX = useDevProxy ? "/spore-api" : "";
  return `${API_BASE}${PATH_PREFIX}${path}`;
}

function sporeTypeToCreationType(type: string): "creature" | "building" | "vehicle" | "adventure" {
  switch (type.toUpperCase()) {
    case "CREATURE":
      return "creature";
    case "BUILDING":
      return "building";
    case "VEHICLE":
    case "UFO":
      return "vehicle";
    case "ADVENTURE":
      return "adventure";
    default:
      return "creature";
  }
}

function sporeTypeToStage(type: string): "cell" | "creature" | "tribe" | "civilization" | "space" {
  switch (type.toUpperCase()) {
    case "CREATURE":
      return "creature";
    case "BUILDING":
      return "civilization";
    case "VEHICLE":
    case "UFO":
      return "space";
    default:
      return "creature";
  }
}

function parseSporeXml(xml: string): SporeAsset[] {
  const document = new DOMParser().parseFromString(xml, "application/xml");
  if (document.querySelector("parsererror")) return [];

  const assets = document.querySelectorAll("asset");
  return Array.from(assets).map((asset) => {
    const text = (tag: string): string | null => {
      const el = asset.querySelector(tag);
      return el ? (el.textContent?.trim() ?? null) : null;
    };
    return {
      id: text("id") ?? "",
      name: text("name") ?? "",
      author: text("author") ?? "",
      type: text("type") ?? "",
      rating: text("rating") ?? "0",
      created: text("created"),
      description: text("description"),
      thumb: text("thumb"),
      image: text("image"),
      tags: text("tags"),
      parent: text("parent"),
      subtype: text("subtype"),
    };
  }).filter((a) => Boolean(a.id && a.name));
}

export async function fetchSporeCreations({
  viewType = "NEWEST",
  startIndex = 0,
  length = 16,
  assetType,
  signal,
}: {
  viewType?: SporeViewType;
  startIndex?: number;
  length?: number;
  assetType?: SporeAssetType;
  signal?: AbortSignal;
}): Promise<{ creations: Creation[]; error: string | null }> {
  const view = SPORE_VIEW_TYPES.includes(viewType as SporeViewType) ? viewType : "NEWEST";
  const path = assetType
    ? `/rest/assets/search/${view}/${startIndex}/${length}/${assetType}`
    : `/rest/assets/search/${view}/${startIndex}/${length}`;

  try {
    const response = await fetch(sporeApiUrl(path), { signal });
    if (!response.ok) {
      return { creations: [], error: `Spore API request failed (${response.status}).` };
    }
    const xml = await response.text();
    const assets = parseSporeXml(xml);

    const creations: Creation[] = assets.map((asset) => ({
      id: asset.id,
      name: asset.name,
      author: asset.author,
      type: sporeTypeToCreationType(asset.type),
      stage: sporeTypeToStage(asset.type),
      popularity: Math.round(Number(asset.rating) * 20) || 0,
      rating: Number(asset.rating) || 0,
      featured: view === "FEATURED",
      screenshots: Boolean(asset.thumb || asset.image),
      requires: [],
      tags: asset.tags ? asset.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      description: asset.description,
      imageUrl: asset.thumb ?? asset.image ?? null,
      createdAt: asset.created,
    }));

    return { creations, error: null };
  } catch (error) {
    if ((error as Error)?.name === "AbortError") throw error;
    return { creations: [], error: "Could not load creations from Spore API." };
  }
}

export async function fetchSporeAssetById({
  assetId,
  signal,
}: {
  assetId: string;
  signal?: AbortSignal;
}): Promise<{ asset: SporeAsset | null; error: string | null }> {
  try {
    const response = await fetch(sporeApiUrl(`/rest/asset/${assetId}`), { signal });
    if (!response.ok) {
      return { asset: null, error: `Spore API request failed (${response.status}).` };
    }
    const xml = await response.text();
    const assets = parseSporeXml(xml);
    return { asset: assets[0] ?? null, error: null };
  } catch (error) {
    if ((error as Error)?.name === "AbortError") throw error;
    return { asset: null, error: "Could not load creation details from Spore API." };
  }
}

function mapSporeAssetToCreation(asset: SporeAsset): Creation {
  return {
    id: asset.id,
    name: asset.name,
    author: asset.author,
    type: sporeTypeToCreationType(asset.type),
    stage: sporeTypeToStage(asset.type),
    popularity: Math.round(Number(asset.rating) * 20) || 0,
    rating: Number(asset.rating) || 0,
    featured: false,
    screenshots: Boolean(asset.thumb || asset.image),
    requires: [],
    tags: asset.tags ? asset.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    description: asset.description,
    imageUrl: asset.thumb ?? asset.image ?? null,
    createdAt: asset.created,
  };
}

export { mapSporeAssetToCreation };
