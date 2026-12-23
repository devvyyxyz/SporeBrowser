import { useCallback, useMemo, useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import Panel from "../Panel.jsx";
import { useCreations } from "../../hooks/useCreations.ts";
import { fetchSporeCreations } from "../../api/spore.ts";
import CreationsFilters from "./CreationsFilters.tsx";
import CreationsCard from "./CreationsCard.tsx";

interface CreationsProps {
  sidebar?: boolean;
  compact?: boolean;
  title?: string;
}

export default function Creations({ sidebar = false, compact = false, title = "Newest in the Sporepedia" }: CreationsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const urlQuery = searchParams.get("q") ?? "";
  const urlType = searchParams.get("type") ?? "All";
  const urlSort = searchParams.get("sort") ?? "Newest";
  const urlFeatured = searchParams.get("featured") === "true";
  const urlScreenshots = searchParams.get("screenshots") === "true";
  const urlStages = searchParams.getAll("stage");
  const urlRequires = searchParams.getAll("requires");
  const urlTags = searchParams.getAll("tag");

  const [query, setQuery] = useState(urlQuery);
  const [type, setType] = useState(urlType);
  const [sort, setSort] = useState(urlSort);
  const [featuredOnly, setFeaturedOnly] = useState(urlFeatured);
  const [screenshotsOnly, setScreenshotsOnly] = useState(urlScreenshots);
  const [stages, setStages] = useState(urlStages);
  const [requires, setRequires] = useState(urlRequires);
  const [tags, setTags] = useState(urlTags);
  const [page, setPageState] = useState(1);
  const perPage = 16;
  const { creations, status, error, total, totalPages, setPage, load } = useCreations({ initial: true, page, perPage });

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query);
    if (type !== "All") params.set("type", type);
    if (sort !== "Newest") params.set("sort", sort);
    if (featuredOnly) params.set("featured", "true");
    if (screenshotsOnly) params.set("screenshots", "true");
    stages.forEach((s) => params.append("stage", s));
    requires.forEach((r) => params.append("requires", r));
    tags.forEach((t) => params.append("tag", t));
    setSearchParams(params, { replace: true });
  }, [query, type, sort, featuredOnly, screenshotsOnly, stages, requires, tags, setSearchParams]);

  useEffect(() => {
    setPageState(1);
    setPage(1);
  }, [query, type, sort, featuredOnly, screenshotsOnly, stages, requires, tags, setPage]);

  const resetPage = useCallback(() => setPageState(1), []);

  const clearFilters = useCallback(() => {
    setQuery("");
    setType("All");
    setSort("Newest");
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

  const visible = useMemo(() => {
    return creations
      .filter((creation) => {
        const haystack = `${creation.name} ${creation.author} ${creation.tags?.join(" ") ?? ""}`.toLowerCase();
        const typeMatches = type === "All" || creation.type === type.toLowerCase();
        const tagMatches = tags.length === 0 || tags.some((t) => creation.tags.includes(t));
        return (
          typeMatches &&
          (!featuredOnly || creation.featured) &&
          (!screenshotsOnly || creation.screenshots) &&
          (stages.length === 0 || stages.some((s) => s.toLowerCase() === creation.stage)) &&
          (requires.length === 0 || creation.requires.some((item) => requires.includes(item))) &&
          (tagMatches) &&
          haystack.includes(query.trim().toLowerCase())
        );
      })
      .sort((a, b) => {
        if (sort === "Most popular") return b.popularity - a.popularity;
        if (sort === "Top rated") return b.rating - a.rating;
        return 0;
      });
  }, [creations, type, featuredOnly, screenshotsOnly, stages, requires, tags, query, sort]);

  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    creations.forEach((c) => c.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [creations]);

  const paginated = visible.slice((page - 1) * perPage, page * perPage);

  const hasFilters = Boolean(
    query.trim() || type !== "All" || featuredOnly || screenshotsOnly || stages.length || requires.length || tags.length,
  );

  const goToPage = useCallback((nextPage: number) => {
    setPageState(nextPage);
    setPage(nextPage);
  }, [setPage]);

  const handleRandom = async () => {
    const result = await fetchSporeCreations({ viewType: "RANDOM", length: 1 });
    if (result.error === null && result.creations.length > 0) {
      navigate(`/sporepedia/creations/${result.creations[0].id}`);
    }
  };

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
        <button className="btn" type="button" onClick={() => load(true)}>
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
    <div className="grid">
      {paginated.map((creation) => (
        <CreationsCard key={creation.id} creation={creation} />
      ))}
    </div>
  );

  const pagination = totalPages > 1 ? (
    <div className="pagination">
      <span className="pagination-count">{total} creations found</span>
      <button
        className="btn sm"
        type="button"
        disabled={page <= 1}
        onClick={() => goToPage(page - 1)}
      >
        ← Prev
      </button>
      <span className="pagination-page">Page {page} of {totalPages}</span>
      <button
        className="btn sm"
        type="button"
        disabled={page >= totalPages}
        onClick={() => goToPage(page + 1)}
      >
        Next →
      </button>
      <button className="btn sm" type="button" onClick={handleRandom}>
        Random creation
      </button>
    </div>
  ) : null;

  const tool = (
    <div className="creations-tool">
      <h2>Featured creations</h2>
      <span>{status === "ready" ? `${paginated.length} of ${total} items` : "Loading..."}</span>
      {error && <span className="error">{error}</span>}
    </div>
  );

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
            type={type}
            sort={sort}
            featuredOnly={featuredOnly}
            screenshotsOnly={screenshotsOnly}
            stages={stages}
            requires={requires}
            tags={tags}
            availableTags={availableTags}
            sidebar
            hasFilters={hasFilters}
            onQueryChange={setQuery}
            onTypeChange={setType}
            onSortChange={setSort}
            onToggleFeatured={() => setFeaturedOnly((v) => !v)}
            onToggleScreenshots={() => setScreenshotsOnly((v) => !v)}
            onToggleStage={(value) => toggle(value, stages, setStages)}
            onToggleRequires={(value) => toggle(value, requires, setRequires)}
            onToggleTag={(value) => toggle(value, tags, setTags)}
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
            type={type}
            sort={sort}
            featuredOnly={featuredOnly}
            screenshotsOnly={screenshotsOnly}
            stages={stages}
            requires={requires}
            tags={tags}
            availableTags={availableTags}
            sidebar={false}
            hasFilters={hasFilters}
            onQueryChange={setQuery}
            onTypeChange={setType}
            onSortChange={setSort}
            onToggleFeatured={() => setFeaturedOnly((v) => !v)}
            onToggleScreenshots={() => setScreenshotsOnly((v) => !v)}
            onToggleStage={(value) => toggle(value, stages, setStages)}
            onToggleRequires={(value) => toggle(value, requires, setRequires)}
            onToggleTag={(value) => toggle(value, tags, setTags)}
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
