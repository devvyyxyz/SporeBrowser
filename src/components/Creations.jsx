import { useState } from "react";
import { Link } from "react-router-dom";
import Panel from "./Panel.jsx";

const TYPES = ["All", "Creatures", "Buildings", "Vehicles"];
const STAGES = ["Cell", "Creature", "Tribe", "Civilization", "Space"];
const PACKS = ["Creepy & Cute Parts Pack", "Bot Parts Pack", "Galactic Adventures"];
const CREATIONS = [
  { name: "Gloopasaur", by: "MossKing", type: "Creatures", stage: "Creature", pop: 312, rating: 4.6, featured: true, screenshots: true, requires: [] },
  { name: "Sky Barge", by: "tinfoil_tom", type: "Vehicles", stage: "Civilization", pop: 248, rating: 4.3, featured: false, screenshots: true, requires: ["Galactic Adventures"] },
  { name: "Bubble Hall", by: "Nettle", type: "Buildings", stage: "Tribe", pop: 186, rating: 4.8, featured: true, screenshots: false, requires: [] },
  { name: "Snapjaw", by: "vex", type: "Creatures", stage: "Cell", pop: 402, rating: 4.1, featured: false, screenshots: true, requires: ["Bot Parts Pack"] },
  { name: "Mud Crawler", by: "oddbod", type: "Vehicles", stage: "Creature", pop: 154, rating: 3.9, featured: false, screenshots: false, requires: [] },
  { name: "Spire of Yum", by: "Pip", type: "Buildings", stage: "Space", pop: 98, rating: 4.9, featured: true, screenshots: true, requires: ["Galactic Adventures", "Creepy & Cute Parts Pack"] },
  { name: "Fire Drake", by: "ember", type: "Creatures", stage: "Creature", pop: 270, rating: 4.4, featured: false, screenshots: true, requires: [] },
  { name: "Hydro City", by: "aqua", type: "Buildings", stage: "Civilization", pop: 190, rating: 4.2, featured: false, screenshots: false, requires: [] },
  { name: "Star Rover", by: "comet", type: "Vehicles", stage: "Space", pop: 330, rating: 4.7, featured: true, screenshots: true, requires: ["Galactic Adventures"] },
  { name: "Tribe Totem", by: "eldritch", type: "Buildings", stage: "Tribe", pop: 110, rating: 3.7, featured: false, screenshots: true, requires: [] },
];

export default function Creations({ sidebar = false, compact = false, title = "Newest in the Sporepedia" }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [screenshotsOnly, setScreenshotsOnly] = useState(false);
  const [stages, setStages] = useState([]);
  const [requires, setRequires] = useState([]);

  const toggle = (value, list, setList) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const visible = CREATIONS.filter((creation) => {
    const haystack = `${creation.name} ${creation.by}`.toLowerCase();
    return (
      (type === "All" || creation.type === type) &&
      (!featuredOnly || creation.featured) &&
      (!screenshotsOnly || creation.screenshots) &&
      (stages.length === 0 || stages.includes(creation.stage)) &&
      (requires.length === 0 || creation.requires.some((item) => requires.includes(item))) &&
      haystack.includes(query.trim().toLowerCase())
    );
  }).sort((a, b) => {
    if (sort === "Most popular") return b.pop - a.pop;
    if (sort === "Top rated") return b.rating - a.rating;
    return 0;
  }).slice(0, 16);

  const hasFilters = Boolean(
    query.trim() || type !== "All" || featuredOnly || screenshotsOnly || stages.length || requires.length,
  );

  const clearFilters = () => {
    setQuery("");
    setType("All");
    setSort("Newest");
    setFeaturedOnly(false);
    setScreenshotsOnly(false);
    setStages([]);
    setRequires([]);
  };

  const results = visible.length === 0 ? (
    <p className="empty">No creations match your filters.</p>
  ) : (
    <div className="grid">
      {visible.map((creation) => (
        <article key={creation.name} className="card">
          <img
            className="thumb"
            src="https://placehold.co/300x200/808080/ffffff?text=300x200"
            alt={creation.name}
          />
          <b>{creation.name}</b>
          <small>by {creation.by}</small>
        </article>
      ))}
    </div>
  );

  return (
    <Panel title={title}>
      {compact ? (
        <div className="creations-compact">
          <div className="creations-tool">
            <h2>Featured creations</h2>
            <span>{visible.length} items</span>
          </div>
          {results}
          <Link className="btn" to="/creations">See all creations</Link>
        </div>
      ) : sidebar ? (
        <div className="creations-layout">
          <aside className="creations-sidebar">
            <div className="creations-sidebar-head">Search &amp; sort</div>
            <div className="creations-search">
              <input
                type="search"
                placeholder="Search creations"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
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
                onClick={() => setType(entry)}
              >
                {entry}
              </button>
            ))}

            <h3>Sort by</h3>
            <div className="sort-row">
              <label htmlFor="creation-sort">Sort</label>
              <select id="creation-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                <option>Newest</option>
                <option>Most popular</option>
                <option>Top rated</option>
              </select>
            </div>

            <h3>Filters</h3>
            <label className="check-row">
              <input type="checkbox" checked={featuredOnly} onChange={(event) => setFeaturedOnly(event.target.checked)} />
              Featured
            </label>
            <label className="check-row">
              <input type="checkbox" checked={screenshotsOnly} onChange={(event) => setScreenshotsOnly(event.target.checked)} />
              Has screenshots
            </label>

            <h3>Spore stage</h3>
            {STAGES.map((entry) => (
              <label className="check-row" key={entry}>
                <input type="checkbox" checked={stages.includes(entry)} onChange={() => toggle(entry, stages, setStages)} />
                {entry}
              </label>
            ))}

            <h3>Requires</h3>
            {PACKS.map((entry) => (
              <label className="check-row" key={entry}>
                <input type="checkbox" checked={requires.includes(entry)} onChange={() => toggle(entry, requires, setRequires)} />
                {entry}
              </label>
            ))}

            <button type="button" className="clear-filters" onClick={clearFilters} disabled={!hasFilters}>
              Clear filters
            </button>
          </aside>

          <div className="creations-content">
            <div className="creations-tool">
              <h2>Featured creations</h2>
              <span>{visible.length} items</span>
            </div>
            {results}
          </div>
        </div>
      ) : (
        <>
          <div className="filters">
            {TYPES.map((entry) => (
              <button
                key={entry}
                type="button"
                className={`btn sm ${entry === type ? "" : "blue"}`}
                aria-pressed={entry === type}
                onClick={() => setType(entry)}
              >
                {entry}
              </button>
            ))}
          </div>
          <div className="creations-tool">
            <h2>Featured creations</h2>
            <span>{visible.length} items</span>
          </div>
          {results}
        </>
      )}
    </Panel>
  );
}