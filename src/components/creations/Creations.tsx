import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Panel from "../Panel.jsx";
import { useCreations } from "../../hooks/useCreations.ts";
import CreationsFilters from "./CreationsFilters.tsx";
import CreationsCard from "./CreationsCard.tsx";

interface CreationsProps {
  sidebar?: boolean;
  compact?: boolean;
  title?: string;
}

export default function Creations({ sidebar = false, compact = false, title = "Newest in the Sporepedia" }: CreationsProps) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [screenshotsOnly, setScreenshotsOnly] = useState(false);
  const [stages, setStages] = useState<string[]>([]);
  const [requires, setRequires] = useState<string[]>([]);
  const { creations, status } = useCreations({ initial: true });

  const toggle = (value: string, list: string[], setList: (next: string[]) => void) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const visible = useMemo(() => {
    return creations
      .filter((creation) => {
        const haystack = `${creation.name} ${creation.author}`.toLowerCase();
        const typeMatches = type === "All" || creation.type === type.toLowerCase();
        return (
          typeMatches &&
          (!featuredOnly || creation.featured) &&
          (!screenshotsOnly || creation.screenshots) &&
          (stages.length === 0 || stages.some((s) => s.toLowerCase() === creation.stage)) &&
          (requires.length === 0 || creation.requires.some((item) => requires.includes(item))) &&
          haystack.includes(query.trim().toLowerCase())
        );
      })
      .sort((a, b) => {
        if (sort === "Most popular") return b.popularity - a.popularity;
        if (sort === "Top rated") return b.rating - a.rating;
        return 0;
      })
      .slice(0, 16);
  }, [creations, type, featuredOnly, screenshotsOnly, stages, requires, query, sort]);

  const hasFilters = Boolean(
    query.trim() || type !== "All" || featuredOnly || screenshotsOnly || stages.length || requires.length,
  );

  const clearFilters = useCallback(() => {
    setQuery("");
    setType("All");
    setSort("Newest");
    setFeaturedOnly(false);
    setScreenshotsOnly(false);
    setStages([]);
    setRequires([]);
  }, []);

  const results = visible.length === 0 ? (
    <p className="empty">No creations match your filters.</p>
  ) : (
    <div className="grid">
      {visible.map((creation) => (
        <CreationsCard key={creation.id} creation={creation} />
      ))}
    </div>
  );

  const tool = (
    <div className="creations-tool">
      <h2>Featured creations</h2>
      <span>{status === "ready" ? `${visible.length} items` : "Loading..."}</span>
    </div>
  );

  return (
    <Panel title={title}>
      {compact ? (
        <div className="creations-compact">
          {tool}
          {results}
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
            sidebar
            hasFilters={hasFilters}
            onQueryChange={setQuery}
            onTypeChange={setType}
            onSortChange={setSort}
            onToggleFeatured={() => setFeaturedOnly((v) => !v)}
            onToggleScreenshots={() => setScreenshotsOnly((v) => !v)}
            onToggleStage={(value) => toggle(value, stages, setStages)}
            onToggleRequires={(value) => toggle(value, requires, setRequires)}
            onClearFilters={clearFilters}
          />
          <div className="creations-content">
            {tool}
            {results}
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
            sidebar={false}
            hasFilters={hasFilters}
            onQueryChange={setQuery}
            onTypeChange={setType}
            onSortChange={setSort}
            onToggleFeatured={() => setFeaturedOnly((v) => !v)}
            onToggleScreenshots={() => setScreenshotsOnly((v) => !v)}
            onToggleStage={(value) => toggle(value, stages, setStages)}
            onToggleRequires={(value) => toggle(value, requires, setRequires)}
            onClearFilters={clearFilters}
          />
          {tool}
          {results}
        </>
      )}
    </Panel>
  );
}
