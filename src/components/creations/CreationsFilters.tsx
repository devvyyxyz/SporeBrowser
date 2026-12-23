export const TYPES = ["All", "Creatures", "Buildings", "Vehicles"];
export const STAGES = ["Cell", "Creature", "Tribe", "Civilization", "Space"];
export const PACKS = ["Creepy & Cute Parts Pack", "Bot Parts Pack", "Galactic Adventures"];

export const SORT_OPTIONS = ["Newest", "Most popular", "Top rated"];

interface CreationsFiltersProps {
  query: string;
  type: string;
  sort: string;
  featuredOnly: boolean;
  screenshotsOnly: boolean;
  stages: string[];
  requires: string[];
  tags: string[];
  availableTags: string[];
  sidebar: boolean;
  hasFilters: boolean;
  onQueryChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onToggleFeatured: () => void;
  onToggleScreenshots: () => void;
  onToggleStage: (value: string) => void;
  onToggleRequires: (value: string) => void;
  onToggleTag: (value: string) => void;
  onClearFilters: () => void;
}

export default function CreationsFilters({
  query,
  type,
  sort,
  featuredOnly,
  screenshotsOnly,
  stages,
  requires,
  tags,
  availableTags,
  sidebar,
  hasFilters,
  onQueryChange,
  onTypeChange,
  onSortChange,
  onToggleFeatured,
  onToggleScreenshots,
  onToggleStage,
  onToggleRequires,
  onToggleTag,
  onClearFilters,
}: CreationsFiltersProps) {
  const tagButtons = availableTags.map((entry) => (
    <button
      key={entry}
      type="button"
      className={`tag-chip ${tags.includes(entry) ? "on" : ""}`}
      aria-pressed={tags.includes(entry)}
      onClick={() => onToggleTag(entry)}
    >
      {entry}
    </button>
  ));

  if (!sidebar) {
    return (
      <div className="filters">
        <div className="filters-search">
          <input
            type="search"
            placeholder="Search creations"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="Search creations"
          />
        </div>
        <div className="filters-type">
          {TYPES.map((entry) => (
            <button
              key={entry}
              type="button"
              className={`btn sm ${entry === type ? "" : "blue"}`}
              aria-pressed={entry === type}
              onClick={() => onTypeChange(entry)}
            >
              {entry}
            </button>
          ))}
        </div>
        <div className="filters-inline">
          <label className="check-row inline">
            <input type="checkbox" checked={featuredOnly} onChange={onToggleFeatured} />
            Featured
          </label>
          <label className="check-row inline">
            <input type="checkbox" checked={screenshotsOnly} onChange={onToggleScreenshots} />
            Has screenshots
          </label>
          {STAGES.map((entry) => (
            <button
              key={entry}
              type="button"
              className={`stage-chip ${stages.includes(entry) ? "on" : ""}`}
              aria-pressed={stages.includes(entry)}
              onClick={() => onToggleStage(entry)}
            >
              {entry}
            </button>
          ))}
          {tagButtons.length > 0 && (
            <div className="filters-tags">
              <span className="tag-label">Tags</span>
              {tagButtons}
            </div>
          )}
        </div>
        <div className="filters-sort">
          <label htmlFor="creation-sort" className="sort-label">Sort</label>
          <select id="creation-sort" value={sort} onChange={(event) => onSortChange(event.target.value)}>
            {SORT_OPTIONS.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
          </select>
        </div>
        {hasFilters && (
          <button type="button" className="clear-filters" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <aside className="creations-sidebar">
      <div className="creations-sidebar-head">Search &amp; sort</div>
      <div className="creations-search">
        <input
          type="search"
          placeholder="Search creations"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Search creations"
        />
      </div>

      <h3>Categories</h3>
      {TYPES.map((entry) => (
        <button
          key={entry}
          type="button"
          className={`cat${type === entry ? " on" : ""}`}
          aria-pressed={type === entry}
          onClick={() => onTypeChange(entry)}
        >
          {entry}
        </button>
      ))}

      <h3>Sort by</h3>
      <div className="sort-row">
        <label htmlFor="creation-sort">Sort</label>
        <select id="creation-sort" value={sort} onChange={(event) => onSortChange(event.target.value)}>
          {SORT_OPTIONS.map((entry) => <option key={entry} value={entry}>{entry}</option>)}
        </select>
      </div>

      <h3>Filters</h3>
      <label className="check-row">
        <input type="checkbox" checked={featuredOnly} onChange={onToggleFeatured} />
        Featured
      </label>
      <label className="check-row">
        <input type="checkbox" checked={screenshotsOnly} onChange={onToggleScreenshots} />
        Has screenshots
      </label>

      <h3>Spore stage</h3>
      {STAGES.map((entry) => (
        <label className="check-row" key={entry}>
          <input type="checkbox" checked={stages.includes(entry)} onChange={() => onToggleStage(entry)} />
          {entry}
        </label>
      ))}

      <h3>Requires</h3>
      {PACKS.map((entry) => (
        <label className="check-row" key={entry}>
          <input type="checkbox" checked={requires.includes(entry)} onChange={() => onToggleRequires(entry)} />
          {entry}
        </label>
      ))}

      {tagButtons.length > 0 && (
        <>
          <h3>Tags</h3>
          <div className="tag-grid">{tagButtons}</div>
        </>
      )}

      <button type="button" className="clear-filters" onClick={onClearFilters} disabled={!hasFilters}>
        Clear filters
      </button>
    </aside>
  );
}
