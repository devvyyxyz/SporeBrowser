import { useState } from "react";
import creatureSprite from "../../assets/Sprites/cropped/creature.png";
import buildingSprite from "../../assets/Sprites/cropped/building.png";
import landVehicleSprite from "../../assets/Sprites/cropped/land-vehicle.png";
import adventureSprite from "../../assets/Sprites/cropped/adventure.png";
import baseGameIcon from "../../assets/icons/BaseGame.png";
import botPartsIcon from "../../assets/icons/BotPartsDLC.png";
import creepyCuteIcon from "../../assets/icons/CreepyCuteDLC.png";
import insectLimbsIcon from "../../assets/icons/InsectLimbsDLC.png";
import galacticAdventureIcon from "../../assets/icons/GalaticAdventureDLC.png";
import {
  Clock,
  Star,
  User,
  TrendingUp,
  Shuffle,
  Award,
  ChevronDown,
  ChevronUp,
  Type,
} from "lucide-react";

export const TYPES = ["Creatures", "Buildings", "Vehicles", "Adventures"];
export const STAGES = ["Cell", "Creature", "Tribe", "Civilization", "Space"];
export const PACKS = [
  "Base Game",
  "Creepy & Cute Parts Pack",
  "Bot Parts Pack",
  "Insect Limbs DLC",
  "Galactic Adventures",
];

const PACK_ICONS: Record<string, string> = {
  "Base Game": baseGameIcon,
  "Creepy & Cute Parts Pack": creepyCuteIcon,
  "Bot Parts Pack": botPartsIcon,
  "Insect Limbs DLC": insectLimbsIcon,
  "Galactic Adventures": galacticAdventureIcon,
};

const ICON_MAP: Record<string, React.ElementType> = {
  Clock,
  Star,
  User,
  TrendingUp,
  Shuffle,
  Award,
  ChevronDown,
  ChevronUp,
  Type,
};

export const SORT_OPTIONS: Array<{
  id: string;
  label: string;
  icon: string;
  field: string | null;
  defaultDirection: "asc" | "desc";
}> = [
  { id: "newest", label: "Newest", icon: "Clock", field: "createdAt", defaultDirection: "desc" },
  { id: "most-popular", label: "Most popular", icon: "TrendingUp", field: "popularity", defaultDirection: "desc" },
  { id: "top-rated", label: "Top rated", icon: "Star", field: "rating", defaultDirection: "desc" },
  { id: "author-az", label: "Author A→Z", icon: "User", field: "author", defaultDirection: "asc" },
  { id: "author-za", label: "Author Z→A", icon: "User", field: "author", defaultDirection: "desc" },
  { id: "oldest", label: "Oldest first", icon: "Clock", field: "createdAt", defaultDirection: "asc" },
  { id: "rating-low-high", label: "Rating: low → high", icon: "Star", field: "rating", defaultDirection: "asc" },
  { id: "rating-high-low", label: "Rating: high → low", icon: "Star", field: "rating", defaultDirection: "desc" },
  { id: "popularity-low-high", label: "Popularity: low → high", icon: "TrendingUp", field: "popularity", defaultDirection: "asc" },
  { id: "popularity-high-low", label: "Popularity: high → low", icon: "TrendingUp", field: "popularity", defaultDirection: "desc" },
  { id: "random", label: "Random", icon: "Shuffle", field: null, defaultDirection: "asc" },
  { id: "featured", label: "Featured first", icon: "Award", field: "featured", defaultDirection: "desc" },
];

interface CreationsFiltersProps {
  query: string;
  types: string[];
  sortId: string;
  sortDirection: "asc" | "desc";
  featuredOnly: boolean;
  screenshotsOnly: boolean;
  stages: string[];
  requires: string[];
  tags: string[];
  availableTags: string[];
  sidebar: boolean;
  hasFilters: boolean;
  onQueryChange: (value: string) => void;
  onToggleType: (value: string) => void;
  onSortSelect: (id: string) => void;
  onToggleFeatured: () => void;
  onToggleScreenshots: () => void;
  onToggleStage: (value: string) => void;
  onToggleRequires: (value: string) => void;
  onToggleTag: (value: string) => void;
  onClearFilters: () => void;
}

const IconComponent = (name: string) => {
  const Comp = ICON_MAP[name];
  return Comp ? <Comp size={14} strokeWidth={1.5} /> : null;
};

function CategoryIcon({ entry }: { entry: string }) {
  if (entry === "Creatures") return <img src={creatureSprite} alt="" />;
  if (entry === "Buildings") return <img src={buildingSprite} alt="" />;
  if (entry === "Adventures") return <img src={adventureSprite} alt="" />;
  return <img src={landVehicleSprite} alt="" />;
}

export default function CreationsFilters({
  query,
  types,
  sortId,
  sortDirection,
  featuredOnly,
  screenshotsOnly,
  stages,
  requires,
  tags,
  availableTags,
  sidebar,
  hasFilters,
  onQueryChange,
  onToggleType,
  onSortSelect,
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

  const currentOption = SORT_OPTIONS.find((o) => o.id === sortId);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  const toggleSortMenu = () => setSortMenuOpen((prev) => !prev);

  if (!sidebar) {
    return (
      <div className="filters-toolbar">
        <div className="filters-left">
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
            {TYPES.map((entry) => {
              const selected = types.includes(entry);
              return (
                <button
                  key={entry}
                  type="button"
                  className={`btn sm ${selected ? "" : "blue"}`}
                  aria-pressed={selected}
                  onClick={() => onToggleType(entry)}
                >
                  {entry}
                </button>
              );
            })}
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
        </div>
        <div className="filters-sort">
          <div className="sort-dropdown">
            <button type="button" className="sort-trigger" onClick={toggleSortMenu}>
              {currentOption ? (
                <span className="sort-label">
                  <IconComponent name={currentOption.icon} />
                  {currentOption.label}
                </span>
              ) : (
                sortId
              )}
              <span className="sort-direction">{sortDirection === "asc" ? "↑" : "↓"}</span>
              <ChevronDown size={14} strokeWidth={1.5} />
            </button>
            {sortMenuOpen && (
              <div className="sort-menu">
                {SORT_OPTIONS.map((option) => {
                  const isSelected = option.id === sortId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`sort-option ${isSelected ? "active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSortSelect(option.id);
                        setSortMenuOpen(false);
                      }}
                    >
                      <IconComponent name={option.icon} />
                      <span>{option.label}</span>
                      {isSelected && (
                        <span className="sort-option-direction">
                          {sortDirection === "asc" ? "↑" : "↓"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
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
      <div className="creations-search">
        <input
          type="search"
          placeholder="Search creations"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          aria-label="Search creations"
        />
      </div>

      <h3 className="categories-title">Categories</h3>
      <div className="cat-grid" role="group" aria-label="Categories">
        {TYPES.map((entry) => {
          const selected = types.includes(entry);
          return (
            <button
              key={entry}
              type="button"
              className={`cat-icon ${selected ? "on" : ""}`}
              aria-pressed={selected}
              aria-label={entry}
              title={entry}
              onClick={() => onToggleType(entry)}
            >
              <CategoryIcon entry={entry} />
            </button>
          );
        })}
      </div>

      <div className="sort-row">
        <label>Sort by</label>
        <div className="sort-dropdown">
          <button type="button" className="sort-trigger" onClick={toggleSortMenu}>
            {currentOption ? (
              <span className="sort-label">
                <IconComponent name={currentOption.icon} />
                {currentOption.label}
              </span>
            ) : (
              sortId
            )}
            <span className="sort-direction">{sortDirection === "asc" ? "↑" : "↓"}</span>
            <ChevronDown size={14} strokeWidth={1.5} />
          </button>
          {sortMenuOpen && (
            <div className="sort-menu">
              {SORT_OPTIONS.map((option) => {
                const isSelected = option.id === sortId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`sort-option ${isSelected ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSortSelect(option.id);
                      setSortMenuOpen(false);
                    }}
                  >
                    <IconComponent name={option.icon} />
                    <span>{option.label}</span>
                    {isSelected && (
                      <span className="sort-option-direction">
                        {sortDirection === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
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
      <div className="cat-grid req-grid" role="group" aria-label="Requires">
        {PACKS.map((entry) => {
          const selected = requires.includes(entry);
          return (
            <button
              key={entry}
              type="button"
              className={`cat-icon ${selected ? "on" : ""}`}
              aria-pressed={selected}
              aria-label={entry}
              title={entry}
              onClick={() => onToggleRequires(entry)}
            >
              <img src={PACK_ICONS[entry]} alt="" />
            </button>
          );
        })}
      </div>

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
