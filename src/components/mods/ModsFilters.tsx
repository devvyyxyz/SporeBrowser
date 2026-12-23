import { Search } from "lucide-react";

export const SORTS = [
  { value: "downloads", label: "Most downloads" },
  { value: "newest", label: "Newest" },
  { value: "name", label: "Name A–Z" },
];

interface ModsFiltersProps {
  query: string;
  sort: string;
  onlyDownloadable: boolean;
  sidebar: boolean;
  hasFilters: boolean;
  onQueryChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onToggleDownloadable: (checked: boolean) => void;
  onClearFilters: () => void;
}

export default function ModsFilters({
  query,
  sort,
  onlyDownloadable,
  sidebar,
  hasFilters,
  onQueryChange,
  onSortChange,
  onToggleDownloadable,
  onClearFilters,
}: ModsFiltersProps) {
  const searchField = (
    <div className={sidebar ? "mods-search-field" : "mods-search mods-search-inline"}>
      <label htmlFor="mod-search" className="visually-hidden">Search mods</label>
      <Search size={16} aria-hidden="true" />
      <input
        id="mod-search"
        type="search"
        placeholder="Search mods or user:name"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );

  const sortSelect = (
    <div className={sidebar ? "sort-row" : "sort-row mods-sort-inline"}>
      <label htmlFor="mod-sort">Sort</label>
      <select id="mod-sort" value={sort} onChange={(event) => onSortChange(event.target.value)}>
        {SORTS.map((entry) => (
          <option key={entry.value} value={entry.value}>{entry.label}</option>
        ))}
      </select>
    </div>
  );

  const clearButton = (
    <button type="button" className={sidebar ? "clear-filters" : "clear-filters"} onClick={onClearFilters} disabled={!hasFilters}>
      Clear filters
    </button>
  );

  if (sidebar) {
    return (
      <aside className="mods-sidebar">
        <div className="mods-sidebar-head">Search &amp; sort</div>
        {searchField}
        <h3>Sort by</h3>
        {sortSelect}
        <label className="check-row">
          <input type="checkbox" checked={onlyDownloadable} onChange={(event) => onToggleDownloadable(event.target.checked)} />
          Only mods with a download
        </label>
        {clearButton}
        <div className="mods-sidebar-note">
          Mods are pulled from GitHub repositories tagged <code>spore-mod</code>. Each listing reads the
          mod&apos;s <code>ModInfo.xml</code> and latest release.
        </div>
      </aside>
    );
  }

  return (
    <div className="mods-toolbar">
      {searchField}
      <div className="mods-toolbar-right">
        <label className="mods-check">
          <input type="checkbox" checked={onlyDownloadable} onChange={(event) => onToggleDownloadable(event.target.checked)} />
          Only with downloads
        </label>
        {sortSelect}
      </div>
    </div>
  );
}
