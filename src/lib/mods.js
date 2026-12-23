const SEARCH_QUERY = "topic:spore-mod OR topic:sporemod OR topic:spore OR topic:spore-api OR topic:spore-mod-list OR topic:spore-mod-catalog";
const CACHE_KEY = "spore-mod-browser:v1";
const CACHE_TTL = 10 * 60 * 1000;
const CONCURRENCY = 10;
const RESULTS_PER_PAGE = 100;
const MAX_PAGES = 10;
const RELEASES_PER_PAGE = 100;

const useDevProxy = !import.meta.env.VITE_GITHUB_API_URL && import.meta.env.DEV;
const API_BASE = import.meta.env.VITE_GITHUB_API_URL ?? (import.meta.env.DEV ? "" : "https://api.github.com");
const PATH_PREFIX = useDevProxy ? "/github-api" : "";

class RateLimitError extends Error {
  constructor(reset) {
    super("GitHub API rate limit exceeded");
    this.name = "RateLimitError";
    this.reset = reset instanceof Date ? reset : null;
  }
}

export class ModsFetchError extends Error {
  constructor(message, options) {
    super(message);
    this.name = "ModsFetchError";
    Object.assign(this, options);
  }
}

function apiUrl(path) {
  return `${API_BASE}${PATH_PREFIX}${path}`;
}

function githubHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "SporeModBrowser",
  };
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

function toFetchError(response) {
  if (response.status === 403 || response.status === 429) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    const reset = response.headers.get("x-ratelimit-reset");
    if (remaining === "0" || response.status === 429) {
      return new RateLimitError(reset ? new Date(Number(reset) * 1000) : null);
    }
  }

  return new ModsFetchError(`GitHub request failed (${response.status}).`);
}

async function ghJson(path, signal) {
  const response = await fetch(apiUrl(path), { headers: githubHeaders(), signal });
  if (!response.ok) throw toFetchError(response);
  return response.json();
}

async function fetchRawText(url, signal) {
  const response = await fetch(url, { headers: githubHeaders(), signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new ModsFetchError(`Could not read ModInfo.xml (${response.status}).`);
  return response.text();
}

function parseModInfo(xml) {
  const document = new DOMParser().parseFromString(xml, "application/xml");
  const root = document.documentElement;
  if (!root || root.nodeName === "parsererror" || document.querySelector("parsererror")) return null;

  const attribute = (name) => root.getAttribute(name);

  const required = (name) => {
    const value = attribute(name);
    if (value == null) return null;
    const trimmed = value.trim();
    if (!trimmed || trimmed.startsWith("$SPOREMOD")) return null;
    return trimmed;
  };

  const optionalString = (name) => {
    const value = attribute(name);
    if (value == null) return null;
    const trimmed = value.trim();
    if (!trimmed || trimmed.startsWith("$SPOREMOD")) return null;
    return trimmed;
  };

  const optionalBoolean = (name) => {
    const value = optionalString(name);
    if (value == null) return false;
    const normalized = value.toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
    return undefined;
  };

  const unique = required("unique");
  const displayName = required("displayName");
  const installerSystemVersion = required("installerSystemVersion");

  if (!unique || !displayName || !installerSystemVersion) return null;
  if (!/^\d+(?:\.\d+){1,3}$/.test(installerSystemVersion)) return null;

  const isExperimental = optionalBoolean("isExperimental");
  const requiresGalaxyReset = optionalBoolean("requiresGalaxyReset");
  const causesSaveDataDependency = optionalBoolean("causesSaveDataDependency");

  if (isExperimental === undefined || requiresGalaxyReset === undefined || causesSaveDataDependency === undefined) {
    return null;
  }

  return {
    unique,
    displayName,
    description: optionalString("description"),
    version: optionalString("version") ?? optionalString("modVersion"),
    isExperimental,
    requiresGalaxyReset,
    causesSaveDataDependency,
  };
}

function isModAsset(asset) {
  return /\.(sporemod|package)$/i.test(asset?.name ?? "");
}

function modAsset(release) {
  return (release?.assets ?? []).find(isModAsset) ?? null;
}

function safeUrl(value) {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

async function buildMod(repo, signal) {
  const owner = repo.owner.login;
  const name = repo.name;
  const xml = await fetchRawText(
    `https://raw.githubusercontent.com/${owner}/${name}/${repo.default_branch}/ModInfo.xml`,
    signal,
  );
  if (xml == null) return null;

  const identity = parseModInfo(xml);
  if (!identity) return null;

  const releases = await ghJson(`/repos/${owner}/${name}/releases?per_page=${RELEASES_PER_PAGE}`, signal);
  const valid = (releases ?? []).filter((release) => !release.draft && !release.prerelease);
  const withAssets = valid.filter((release) => modAsset(release));
  const latest = withAssets.reduce((best, release) => {
    const bestTime = new Date(best.published_at ?? best.created_at ?? 0).getTime();
    const time = new Date(release.published_at ?? release.created_at ?? 0).getTime();
    return time > bestTime ? release : best;
  }, null);
  const asset = latest ? modAsset(latest) : null;

  let downloads = null;
  if (withAssets.length > 0) {
    downloads = withAssets.reduce((sum, release) => {
      const releaseDownloads = (release.assets ?? [])
        .filter(isModAsset)
        .reduce((total, item) => total + (Number(item.download_count) || 0), 0);
      return sum + releaseDownloads;
    }, 0);
  }

  const publishedDate = latest?.published_at
    ? new Date(latest.published_at)
    : repo.updated_at
      ? new Date(repo.updated_at)
      : null;

  return {
    unique: identity.unique,
    displayName: identity.displayName,
    description: identity.description || repo.description || "",
    version: latest?.tag_name ? latest.tag_name.replace(/^v/i, "") : identity.version,
    isExperimental: identity.isExperimental,
    requiresGalaxyReset: identity.requiresGalaxyReset,
    causesSaveDataDependency: identity.causesSaveDataDependency,
    author: owner,
    repoUrl: repo.html_url,
    projectUrl: safeUrl(repo.homepage),
    downloadUrl: asset?.browser_download_url ?? null,
    downloadName: asset?.name ?? null,
    publishedAt: Number.isNaN(publishedDate?.getTime()) ? null : publishedDate,
    downloads,
  };
}

export async function fetchMods({ signal, onProgress } = {}) {
  const TOPICS = ["spore-mod", "sporemod", "spore", "spore-api", "spore-mod-list", "spore-mod-catalog"];

  const loadPage = async (topic, page) => {
    const query = new URLSearchParams({
      q: `topic:${topic}`,
      per_page: String(RESULTS_PER_PAGE),
      page: String(page),
    });
    return ghJson(`/search/repositories?${query}`, signal);
  };

  const repoMap = new Map();
  for (const topic of TOPICS) {
    let page = 1;
    let data = await loadPage(topic, page);
    while (page <= MAX_PAGES) {
      const items = data?.items ?? [];
      for (const item of items) repoMap.set(`${item.owner.login}/${item.name}`, item);
      if (items.length < RESULTS_PER_PAGE || page >= MAX_PAGES) break;
      page += 1;
      data = await loadPage(topic, page);
    }
  }
  const repos = [...repoMap.values()];

  const mods = new Map();
  let next = 0;
  let done = 0;
  let fatal = null;
  let errors = 0;

  const worker = async () => {
    while (fatal == null) {
      if (signal?.aborted) return;
      const index = next;
      next += 1;
      if (index >= repos.length) return;

      try {
        const mod = await buildMod(repos[index], signal);
        if (mod) {
          const key = mod.unique.toLowerCase();
          const existing = mods.get(key);
          const better = !existing
            || (mod.downloads ?? 0) > (existing.downloads ?? 0)
            || ((mod.downloads ?? 0) === (existing.downloads ?? 0) && (mod.publishedAt?.getTime() ?? 0) > (existing.publishedAt?.getTime() ?? 0));
          if (better) mods.set(key, mod);
        }
      } catch (error) {
        if (signal?.aborted) return;
        if (error instanceof RateLimitError) {
          fatal = error;
          return;
        }
        if (error?.name !== "AbortError") errors += 1;
      } finally {
        done += 1;
        onProgress?.({ done, total: repos.length });
      }
    }
  };

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  return {
    mods: [...mods.values()],
    fatal,
    total: repos.length,
    scanned: done,
    errors,
  };
}

export function readModsCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.mods) || typeof data.fetchedAt !== "number") return null;
    return data;
  } catch {
    return null;
  }
}

function writeModsCache(mods, fetchedAt) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ mods, fetchedAt }));
  } catch {
    return;
  }
}

export function rateLimitMessage(error) {
  if (error instanceof RateLimitError && error.reset) {
    return `GitHub's API rate limit resets at ${error.reset.toLocaleTimeString()}. Please try again then.`;
  }
  return "GitHub's API rate limit was reached. Please try again in a few minutes.";
}

export async function loadMods({ force = false, signal, onProgress } = {}) {
  if (!force) {
    const cached = readModsCache();
    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
      return {
        mods: cached.mods,
        fetchedAt: cached.fetchedAt,
        cached: true,
        partial: false,
        error: null,
        total: cached.mods.length,
        scanned: cached.mods.length,
        errors: 0,
      };
    }
  }

  let result;
  try {
    result = await fetchMods({ signal, onProgress });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    if (error instanceof RateLimitError) {
      throw new ModsFetchError(rateLimitMessage(error), { cause: error });
    }
    throw new ModsFetchError("Could not load mods. Check your connection and try again.");
  }

  const fetchedAt = Date.now();
  if (result.mods.length > 0 && !result.fatal) {
    writeModsCache(result.mods, fetchedAt);
  }

  return {
    mods: result.mods,
    fetchedAt,
    cached: false,
    partial: Boolean(result.fatal && result.mods.length > 0),
    error: result.fatal && result.mods.length === 0 ? rateLimitMessage(result.fatal) : null,
    total: result.total,
    scanned: result.scanned,
    errors: result.errors,
  };
}