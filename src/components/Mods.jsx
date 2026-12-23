import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  Download,
  ExternalLink,
  Github,
  Loader2,
  RefreshCw,
  Search,
} from "lucide-react";
import Panel from "./Panel.jsx";
import { loadMods, readModsCache } from "../lib/mods.js";

const SORTS = [
  { value: "downloads", label: "Most downloads" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "author", label: "Author A–Z" },
];

function modWarnings(mod) {
  return [
    mod.isExperimental && {
      key: "experimental",
      label: "Experimental",
      detail: "This mod is experimental. It may contain bugs or cause unintended behavior.",
    },
    mod.requiresGalaxyReset && {
      key: "galaxy",
      label: "Galaxy reset required",
      detail: "This mod requires a galaxy reset, which erases your saved games.",
    },
    mod.causesSaveDataDependency && {
      key: "saves",
      label: "Save data dependency",
      detail: "This mod causes save data dependency. Uninstalling it may corrupt or damage your saved games.",
    },
  ].filter(Boolean);
}

function formatDate(value) {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) return "—";
  return value.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function formatDownloads(value) {
  return value == null ? "—" : value.toLocaleString();
}

function sortMods(items, sort) {
  const sorted = [...items];
  if (sort === "newest") {
    sorted.sort((a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0)
      || a.displayName.localeCompare(b.displayName));
  } else if (sort === "oldest") {
    sorted.sort((a, b) => (a.publishedAt?.getTime() ?? 0) - (b.publishedAt?.getTime() ?? 0)
      || a.displayName.localeCompare(b.displayName));
  } else if (sort === "name") {
    sorted.sort((a, b) => a.displayName.localeCompare(b.displayName));
  } else if (sort === "name-desc") {
    sorted.sort((a, b) => b.displayName.localeCompare(a.displayName));
  } else if (sort === "author") {
    sorted.sort((a, b) => a.author.localeCompare(b.author) || a.displayName.localeCompare(b.displayName));
  } else {
    sorted.sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0)
      || a.displayName.localeCompare(b.displayName));
  }
  return sorted;
}

function ModCard({ mod, onDownload }) {
  const warnings = modWarnings(mod);

  return (
    <article className="mod-card">
      <div className="mod-card-body">
        <div className="mod-card-title">
          <a href={mod.repoUrl} target="_blank" rel="noreferrer">{mod.displayName}</a>
          {warnings.map((warning) => (
            <span className="mod-badge" key={warning.key} title={warning.detail}>
              <AlertTriangle size={12} aria-hidden="true" />
              {warning.label}
            </span>
          ))}
        </div>
        <p className="mod-desc">{mod.description || "No description provided."}</p>
        <p className="mod-meta">
          <span>By <a href={`https://github.com/${mod.author}`} target="_blank" rel="noreferrer">{mod.author}</a></span>
          <span aria-hidden="true">·</span>
          <span>Version {mod.version || "—"}</span>
          <span aria-hidden="true">·</span>
          <span>Updated {formatDate(mod.publishedAt)}</span>
          <span aria-hidden="true">·</span>
          <span>{formatDownloads(mod.downloads)} downloads</span>
        </p>
      </div>
      <div className="mod-card-actions">
        <button
          type="button"
          className="btn sm"
          disabled={!mod.downloadUrl}
          title={mod.downloadUrl ? undefined : "No downloadable release"}
          onClick={() => onDownload(mod)}
        >
          <Download size={16} aria-hidden="true" />
          Download
        </button>
        <a className="btn sm blue" href={mod.repoUrl} target="_blank" rel="noreferrer">
          <Github size={16} aria-hidden="true" />
          GitHub
        </a>
        {mod.projectUrl && (
          <a className="btn sm" href={mod.projectUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={16} aria-hidden="true" />
            Website
          </a>
        )}
      </div>
    </article>
  );
}

function DownloadDialog({ mod, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mod-download-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="mod-download-title">{mod.displayName}</h3>
        <p className="modal-text">
          Download <code>{mod.downloadName}</code> and install it with the Spore ModAPI Easy Installer.
          See the <a href="https://launcherkit.sporecommunity.com/" target="_blank" rel="noreferrer">installation guide</a> for details.
        </p>
        <ul className="modal-warnings">
          {modWarnings(mod).map((warning) => <li key={warning.key}>{warning.detail}</li>)}
        </ul>
        <div className="modal-actions">
          <button type="button" className="btn sm" onClick={onClose}>Cancel</button>
          <a className="btn sm blue" href={mod.downloadUrl} download onClick={onClose}>
            <Download size={16} aria-hidden="true" />
            Download mod
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Mods({ sidebar = false }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [initialCache] = useState(readModsCache);
  const [mods, setMods] = useState(initialCache?.mods ?? []);
  const [lastUpdated, setLastUpdated] = useState(initialCache?.fetchedAt ?? null);
  const [status, setStatus] = useState(initialCache ? "refreshing" : "loading");
  const [error, setError] = useState(null);
  const [partial, setPartial] = useState(false);
  const [total, setTotal] = useState(initialCache?.mods.length ?? 0);
  const [scanned, setScanned] = useState(initialCache?.mods.length ?? 0);
  const [errors, setErrors] = useState(0);
  const [progress, setProgress] = useState(null);
  const [query, setQuery] = useState(searchParams.get("search") ?? "");
  const [sort, setSort] = useState("downloads");
  const [onlyDownloadable, setOnlyDownloadable] = useState(false);
  const [activeMod, setActiveMod] = useState(null);
  const controllerRef = useRef(null);

  const load = useCallback(async (force) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("refreshing");
    setProgress(null);

    try {
      const result = await loadMods({
        force,
        signal: controller.signal,
        onProgress: ({ done, total: totalCount }) => {
          if (!controller.signal.aborted) setProgress({ done, total: totalCount });
        },
      });

      if (controller.signal.aborted) return;

      setMods(result.mods);
      setLastUpdated(result.fetchedAt);
      setError(result.error);
      setPartial(result.partial);
      setTotal(result.total);
      setScanned(result.scanned);
      setErrors(result.errors);
      setStatus("ready");
      setProgress(null);
    } catch (fetchError) {
      if (controller.signal.aborted || fetchError?.name === "AbortError") return;
      setError(fetchError?.message || "Could not load mods.");
      setStatus("ready");
      setProgress(null);
    }
  }, []);

  useEffect(() => {
    load(false);
    return () => controllerRef.current?.abort();
  }, [load]);

  useEffect(() => {
    if (!activeMod) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveMod(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeMod]);

  const updateQuery = (value) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set("search", value);
    else next.delete("search");
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setQuery("");
    setSort("downloads");
    setOnlyDownloadable(false);
    const next = new URLSearchParams(searchParams);
    next.delete("search");
    setSearchParams(next, { replace: true });
  };

  const trimmedQuery = query.trim();
  const isUserSearch = /^user:.+/i.test(trimmedQuery);
  const authorFilter = isUserSearch ? trimmedQuery.slice(5).trim().toLowerCase() : "";
  const textFilter = isUserSearch ? "" : trimmedQuery.toLowerCase();

  const visible = useMemo(() => {
    const items = mods.filter((mod) => {
      if (onlyDownloadable && !mod.downloadUrl) return false;
      if (authorFilter && mod.author.toLowerCase() !== authorFilter) return false;
      if (textFilter) {
        const haystack = `${mod.displayName} ${mod.description} ${mod.author}`.toLowerCase();
        if (!haystack.includes(textFilter)) return false;
      }
      return true;
    });
    return sortMods(items, sort);
  }, [mods, textFilter, authorFilter, sort, onlyDownloadable]);

  const hasFilters = Boolean(trimmedQuery || sort !== "downloads" || onlyDownloadable);

  const results = status === "loading" || (status === "refreshing" && mods.length === 0) ? (
    <div className="mods-loading" role="status">
      <Loader2 size={22} className="mods-spinner" aria-hidden="true" />
      <p>
        {progress
          ? `Fetching mod info ${progress.done} of ${progress.total}...`
          : "Loading community mods..."}
      </p>
    </div>
  ) : error && mods.length === 0 ? (
    <div className="mods-error" role="alert">
      <AlertTriangle size={22} aria-hidden="true" />
      <div>
        <h3>Could not load mods</h3>
        <p>{error}</p>
        <button type="button" className="btn sm" onClick={() => load(true)}>
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </button>
      </div>
    </div>
  ) : visible.length === 0 ? (
    <div className="mods-empty">
      <p>No mods match your filters.</p>
      <button type="button" className="btn sm" onClick={clearFilters}>Clear filters</button>
    </div>
  ) : (
    <>
      {(partial || error || errors > 0) && (
        <div className="mods-banner" role="status">
          {partial
            ? `Showing ${mods.length} of ${total} mods; the update stopped early after ${scanned} repositories.`
            : error
              ? `${error} Showing the last successful list.`
              : "Some repositories could not be read."}
        </div>
      )}
      <div className="mods-list">
        {visible.map((mod) => (
          <ModCard key={mod.unique} mod={mod} onDownload={setActiveMod} />
        ))}
      </div>
    </>
  );

  const summary = (
    <div className="mods-summary">
      <span>{mods.length} mods</span>
      {lastUpdated && <span>· Updated {new Date(lastUpdated).toLocaleString()}</span>}
      {!lastUpdated && status !== "ready" && <span>· Pulling from GitHub...</span>}
      {status === "refreshing" && mods.length > 0 && (
        <span className="mods-updating"><Loader2 size={13} aria-hidden="true" /> Updating</span>
      )}
      <button type="button" className="btn sm mods-refresh" onClick={() => load(true)} disabled={status === "refreshing"}>
        <RefreshCw size={16} aria-hidden="true" />
        Refresh
      </button>
    </div>
  );

  return (
    <Panel title="Community mods">
      {error && mods.length === 0 ? (
        results
      ) : sidebar ? (
        <div className="mods-layout">
          <aside className="mods-sidebar">
            <div className="mods-sidebar-head">Search &amp; sort</div>
            <div className="mods-search">
              <label htmlFor="mod-search" className="visually-hidden">Search mods</label>
              <div className="mods-search-field">
                <Search size={16} aria-hidden="true" />
                <input
                  id="mod-search"
                  type="search"
                  placeholder="Search mods or user:name"
                  value={query}
                  onChange={(event) => updateQuery(event.target.value)}
                />
              </div>
            </div>
            <h3>Sort by</h3>
            <div className="sort-row">
              <label htmlFor="mod-sort">Sort</label>
              <select id="mod-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORTS.map((entry) => (
                  <option key={entry.value} value={entry.value}>{entry.label}</option>
                ))}
              </select>
            </div>
            <label className="check-row">
              <input
                type="checkbox"
                checked={onlyDownloadable}
                onChange={(event) => setOnlyDownloadable(event.target.checked)}
              />
              Only mods with a download
            </label>
            <button type="button" className="clear-filters" onClick={clearFilters} disabled={!hasFilters}>
              Clear filters
            </button>
          </aside>
          <div className="mods-content">
            {summary}
            {results}
          </div>
        </div>
      ) : (
        <>
          <div className="mods-toolbar">
            <div className="mods-search mods-search-inline">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search mods or user:name"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                aria-label="Search mods"
              />
            </div>
            <div className="mods-toolbar-right">
              <label className="mods-check">
                <input
                  type="checkbox"
                  checked={onlyDownloadable}
                  onChange={(event) => setOnlyDownloadable(event.target.checked)}
                />
                Only with downloads
              </label>
              <div className="sort-row mods-sort-inline">
                <label htmlFor="mod-sort">Sort</label>
                <select id="mod-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                  {SORTS.map((entry) => (
                    <option key={entry.value} value={entry.value}>{entry.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          {summary}
          {results}
        </>
      )}
      {activeMod && <DownloadDialog mod={activeMod} onClose={() => setActiveMod(null)} />}
    </Panel>
  );
}