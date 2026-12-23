import { useCallback, useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Panel from "../Panel.jsx";
import { useCreations } from "../../hooks/useCreations.ts";
import CreationsFilters, { TYPES } from "./CreationsFilters.tsx";
import CreationsCard from "./CreationsCard.tsx";
import type { Creation } from "../../api/types.ts";

const typeKey = (entry: string) => entry.toLowerCase().replace(/s$/, "");

const requiredPacks = (creation: Creation) =>
  creation.requires.length > 0 ? creation.requires : ["Base Game"];

const SORT_OPTION_MAP: Record<string, { field: keyof Creation | null; defaultDirection: "asc" | "desc" }> = {
  newest: { field: "createdAt", defaultDirection: "desc" },
  "most-popular": { field: "popularity", defaultDirection: "desc" },
  "top-rated": { field: "rating", defaultDirection: "desc" },
  "author-az": { field: "author", defaultDirection: "asc" },
  "author-za": { field: "author", defaultDirection: "desc" },
  oldest: { field: "createdAt", defaultDirection: "asc" },
  "rating-low-high": { field: "rating", defaultDirection: "asc" },
  "rating-high-low": { field: "rating", defaultDirection: "desc" },
  "popularity-low-high": { field: "popularity", defaultDirection: "asc" },
  "popularity-high-low": { field: "popularity", defaultDirection: "desc" },
  random: { field: null, defaultDirection: "asc" },
  featured: { field: "featured", defaultDirection: "desc" },
};

interface CreationsProps {
  sidebar?: boolean;
  compact?: boolean;
  title?: string;
}

export default function Creations({ sidebar = false, compact = false, title = "Newest in the Sporepedia" }: CreationsProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const urlTypes = searchParams.getAll("type").filter((entry) => entry !== "All");
  const urlSortId = searchParams.get("sort") ?? "most-popular";
  const urlSortDir = (searchParams.get("sortDir") as "asc" | "desc") ?? "desc";
  const urlFeatured = searchParams.get("featured") === "true";
  const urlScreenshots = searchParams.get("screenshots") === "true";
  const urlStages = searchParams.getAll("stage");
  const urlRequires = searchParams.getAll("requires");
  const urlTags = searchParams.getAll("tag");

  // Load sort preference from localStorage, fall back to URL, then default
  const storedSort = localStorage.getItem("spore-sort-id");
  const storedSortDir = localStorage.getItem("spore-sort-dir");
  const initialSortId = storedSort ?? urlSortId ?? "most-popular";
  const initialSortDir = (storedSortDir ?? urlSortDir ?? "desc") as "asc" | "desc";

  const [query, setQuery] = useState(urlQuery);
  const [types, setTypes] = useState<string[]>(urlTypes);
  const [sortId, setSortId] = useState(initialSortId);
  const [sortDirection, setSortDirection] = useState(initialSortDir);
  const [featuredOnly, setFeaturedOnly] = useState(urlFeatured);
  const [screenshotsOnly, setScreenshotsOnly] = useState(urlScreenshots);
  const [stages, setStages] = useState(urlStages);
  const [requires, setRequires] = useState(urlRequires);
  const [tags, setTags] = useState(urlTags);
  const [page, setPageState] = useState(1);
  const [sortAnimation, setSortAnimation] = useState(false);
  const perPage = 25;
  const { creations, status, error, reload } = useCreations({ initial: true });

  useEffect(() => {
    localStorage.setItem("spore-sort-id", sortId);
    localStorage.setItem("spore-sort-dir", sortDirection);
  }, [sortId, sortDirection]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query);
    if (types.length > 0 && types.length < TYPES.length) {
      types.forEach((entry) => params.append("type", entry));
    }
    if (sortId !== "most-popular") params.set("sort", sortId);
    if (sortDirection !== "desc") params.set("sortDir", sortDirection);
    if (featuredOnly) params.set("featured", "true");
    if (screenshotsOnly) params.set("screenshots", "true");
    stages.forEach((s) => params.append("stage", s));
    requires.forEach((r) => params.append("requires", r));
    tags.forEach((t) => params.append("tag", t));
    setSearchParams(params, { replace: true });
  }, [query, types, sortId, sortDirection, featuredOnly, screenshotsOnly, stages, requires, tags, setSearchParams]);

  useEffect(() => {
    setPageState(1);
  }, [query, types, sortId, sortDirection, featuredOnly, screenshotsOnly, stages, requires, tags]);

  const resetPage = useCallback(() => setPageState(1), []);

  const clearFilters = useCallback(() => {
    setQuery("");
    setTypes([]);
    setSortId("most-popular");
    setSortDirection("desc");
    setFeaturedOnly(false);
    setScreenshotsOnly(false);
    setStages([]);
    setRequires([]);
    setTags([]);
    resetPage();
  }, [resetPage]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearFilters();
      }
      if (event.key === "/" && document.activeElement === document.body) {
        event.preventDefault();
        const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement | null;
        searchInput?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [clearFilters]);

  const toggle = (value: string, list: string[], setList: (next: string[]) => void) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const allTypes = TYPES;

  const toggleType = (value: string) => {
    setTypes((prev) =>
      prev.includes(value) ? prev.filter((entry) => entry !== value) : [...prev, value],
    );
  };

  const visible = useMemo(() => {
    let sorted = creations
      .filter((creation) => {
        const haystack = `${creation.name} ${creation.author} ${creation.tags?.join(" ") ?? ""}`.toLowerCase();
        const typeMatches =
          types.length === 0 || types.some((entry) => creation.type === typeKey(entry));
        const tagMatches = tags.length === 0 || tags.some((t) => creation.tags.includes(t));
        return (
          typeMatches &&
          (!featuredOnly || creation.featured) &&
          (!screenshotsOnly || creation.screenshots) &&
          (stages.length === 0 || stages.some((s) => s.toLowerCase() === creation.stage)) &&
          (requires.length === 0 ||
            requiredPacks(creation).some((item) => requires.includes(item))) &&
          (tagMatches) &&
          haystack.includes(query.trim().toLowerCase())
        );
      });

    const sortConf = SORT_OPTION_MAP[sortId];
    const field = sortConf?.field;
    const dir = sortDirection === "asc" ? 1 : -1;

    if (field === null || sortId === "random") {
      sorted = sorted.sort(() => Math.random() - 0.5);
    } else if (field === "featured") {
      sorted = sorted.sort((a, b) => (Number(a[field]) - Number(b[field])) * dir);
    } else if (field === "author") {
      sorted = sorted.sort((a, b) => {
        const av = (a[field] as string)?.toLowerCase() ?? "";
        const bv = (b[field] as string)?.toLowerCase() ?? "";
        return av.localeCompare(bv) * dir;
      });
    } else if (field === "createdAt") {
      sorted = sorted.sort((a, b) => {
        const av = a[field] ? new Date(a[field] as string).getTime() : 0;
        const bv = b[field] ? new Date(b[field] as string).getTime() : 0;
        return (av - bv) * dir;
      });
    } else {
      sorted = sorted.sort((a, b) => {
        const av = Number(a[field]) || 0;
        const bv = Number(b[field]) || 0;
        return (av - bv) * dir;
      });
    }

    setSortAnimation(false);
    return sorted;
  }, [creations, types, featuredOnly, screenshotsOnly, stages, requires, tags, query, sortId, sortDirection]);

  useEffect(() => {
    setSortAnimation(true);
  }, [sortId, sortDirection]);

  const paginated = visible.slice((page - 1) * perPage, page * perPage);
  const pageCount = Math.max(1, Math.ceil(visible.length / perPage));

  useEffect(() => {
    if (page > pageCount) setPageState(1);
  }, [page, pageCount]);

  const hasFilters = Boolean(
    query.trim() ||
      (types.length > 0 && types.length < allTypes.length) ||
      featuredOnly || screenshotsOnly || stages.length || requires.length || tags.length,
  );

  const goToPage = useCallback((nextPage: number) => {
    const clamped = Math.max(1, Math.min(nextPage, pageCount));
    setPageState(clamped);
  }, [pageCount]);

  const results = paginated.length === 0 ? (
    status === "loading" ? (
      <div className="grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card skeleton">
            <div className="skeleton-thumb"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
          </div>
        ))}
      </div>
    ) : error ? (
      <div className="empty">
        <p>Could not load creations.</p>
        <button className="btn" type="button" onClick={() => reload()}>
          Try again
        </button>
      </div>
    ) : (
      <div className="empty">
        <p>No creations match your filters.</p>
        {hasFilters && (
          <button className="btn" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>
    )
  ) : (
    <div className={`grid${sortAnimation ? " sort-anim" : ""}`}>
      {paginated.map((creation) => (
        <CreationsCard key={creation.id} creation={creation} />
      ))}
    </div>
  );

  const windowStart = Math.max(1, page - 2);
  const windowEnd = Math.min(pageCount, windowStart + 4);
  const visiblePages = Array.from(
    { length: windowEnd - windowStart + 1 },
    (_, i) => windowStart + i,
  );

  const pagination = pageCount > 1 ? (
    <div className="pagination">
      <span className="pagination-count">{visible.length} creations found</span>
      <div className="pagination-pages">
        <button
          className="btn sm"
          type="button"
          disabled={page <= 1}
          onClick={() => goToPage(page - 1)}
          aria-label="Previous page"
        >
          ← Prev
        </button>
        {windowStart > 1 && (
          <>
            <button
              className="page-btn"
              type="button"
              onClick={() => goToPage(1)}
            >
              1
            </button>
            {windowStart > 2 && <span className="page-ellipsis">…</span>}
          </>
        )}
        {visiblePages.map((n) => (
          <button
            key={n}
            className={`page-btn${n === page ? " on" : ""}`}
            type="button"
            aria-current={n === page ? "page" : undefined}
            onClick={() => goToPage(n)}
          >
            {n}
          </button>
        ))}
        {windowEnd < pageCount && (
          <>
            {windowEnd < pageCount - 1 && <span className="page-ellipsis">…</span>}
            <button
              className="page-btn"
              type="button"
              onClick={() => goToPage(pageCount)}
            >
              {pageCount}
            </button>
          </>
        )}
        <button
          className="btn sm"
          type="button"
          disabled={page >= pageCount}
          onClick={() => goToPage(page + 1)}
          aria-label="Next page"
        >
          Next →
        </button>
      </div>
    </div>
  ) : null;

  const tool = error ? <span className="error">{error}</span> : null;

  return (
    <Panel title={title}>
      {compact ? (
        <div className="creations-compact">
          {tool}
          {results}
          {pagination}
          <Link className="btn" to="/creations">See all creations</Link>
        </div>
      ) : sidebar ? (
        <div className="creations-layout">
          <CreationsFilters
            query={query}
            types={types}
            sortId={sortId}
            sortDirection={sortDirection}
            featuredOnly={featuredOnly}
            screenshotsOnly={screenshotsOnly}
            stages={stages}
            requires={requires}
            sidebar
            hasFilters={hasFilters}
            onQueryChange={setQuery}
            onToggleType={toggleType}
            onSortSelect={(id) => {
              if (id === sortId) {
                setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
              } else {
                setSortId(id);
              }
            }}
            onToggleFeatured={() => setFeaturedOnly((v) => !v)}
            onToggleScreenshots={() => setScreenshotsOnly((v) => !v)}
            onToggleStage={(value) => toggle(value, stages, setStages)}
            onToggleRequires={(value) => toggle(value, requires, setRequires)}
            onClearFilters={clearFilters}
          />
          <div className="creations-content">
            {tool}
            {results}
            {pagination}
          </div>
        </div>
      ) : (
        <>
          <CreationsFilters
            query={query}
            types={types}
            sortId={sortId}
            sortDirection={sortDirection}
            featuredOnly={featuredOnly}
            screenshotsOnly={screenshotsOnly}
            stages={stages}
            requires={requires}
            sidebar={false}
            hasFilters={hasFilters}
            onQueryChange={setQuery}
            onToggleType={toggleType}
            onSortSelect={(id) => {
              if (id === sortId) {
                setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
              } else {
                setSortId(id);
              }
            }}
            onToggleFeatured={() => setFeaturedOnly((v) => !v)}
            onToggleScreenshots={() => setScreenshotsOnly((v) => !v)}
            onToggleStage={(value) => toggle(value, stages, setStages)}
            onToggleRequires={(value) => toggle(value, requires, setRequires)}
            onClearFilters={clearFilters}
          />
          {tool}
          {results}
          {pagination}
        </>
      )}
    </Panel>
  );
}
