import { useState } from "react";
import Panel from "./Panel.jsx";

const CATEGORIES = ["All", "Creature parts", "Textures", "Sounds", "Gameplay", "Bugfix", "UI", "Other"];
const TAGS = [
  "Cell stage",
  "Creature stage",
  "Tribal stage",
  "Civilisation stage",
  "Space stage",
  "Parts",
  "Open source",
  "Gameplay",
  "Bugfix",
  "UI",
  "Textures",
  "Sounds",
  "Other",
  "Cell editor",
  "Creature editor",
  "Building editor",
  "Vehicle/UFO editor",
  "Adventure editor",
  "QoL",
  "Share safe",
];
const MODS = [
  { name: "No Limit Scaling", ver: "0.3", size: "1.2 MB", downloads: 412, category: "Bugfix", tags: ["Space stage", "Open source", "QoL"] },
  { name: "Extra Paint Pack", ver: "1.0", size: "8.6 MB", downloads: 1290, category: "Textures", tags: ["Parts", "Creature editor", "Building editor", "Vehicle/UFO editor", "Share safe"] },
  { name: "Longer Spines", ver: "2.1", size: "640 KB", downloads: 877, category: "Creature parts", tags: ["Creature stage", "Creature editor", "Open source", "QoL"] },
  { name: "UI Overhaul", ver: "1.2", size: "430 KB", downloads: 650, category: "UI", tags: ["Space stage", "Adventure editor", "Open source"] },
  { name: "Cell Visualizer", ver: "0.8", size: "1.9 MB", downloads: 290, category: "Visual", tags: ["Cell stage", "Cell editor", "Textures"] },
  { name: "Adventure Tools", ver: "3.0", size: "5.4 MB", downloads: 2100, category: "Gameplay", tags: ["Adventure editor", "Share safe", "Open source"] },
  { name: "Vehicle Painter", ver: "1.1", size: "3.8 MB", downloads: 780, category: "Textures", tags: ["Vehicle/UFO editor", "Parts", "Space stage"] },
  { name: "Bug Squasher", ver: "2.4", size: "900 KB", downloads: 1560, category: "Bugfix", tags: ["Civilisation stage", "Open source", "QoL"] },
];

export default function Mods({ sidebar } = { sidebar: false }) {
  const [got, setGot] = useState(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Newest");
  const [tags, setTags] = useState([]);

  const toggleTag = (value) => {
    setTags((prev) => (prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]));
  };

  const visible = MODS.filter((mod) => {
    const haystack = `${mod.name} ${mod.tags.join(" ")}`.toLowerCase();
    return (
      (category === "All" || mod.category === category) &&
      (tags.length === 0 || tags.some((t) => mod.tags.includes(t))) &&
      haystack.includes(query.trim().toLowerCase())
    );
  }).sort((a, b) => {
    if (sort === "Most popular") return b.downloads - a.downloads;
    if (sort === "Top rated") return b.downloads - a.downloads;
    return 0;
  }).slice(0, 16);

  const hasFilters = Boolean(query.trim() || category !== "All" || tags.length);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("Newest");
    setTags([]);
  };

  const results = visible.length === 0 ? (
    <p className="empty">No mods match your filters.</p>
  ) : (
    <div className="scroll">
      <table>
        <thead><tr><th>Mod</th><th>Version</th><th>Size</th><th>Downloads</th><th></th></tr></thead>
        <tbody>
          {visible.map((mod) => (
            <tr key={mod.name}>
              <td><b>{mod.name}</b></td><td>{mod.ver}</td><td>{mod.size}</td><td>{mod.downloads}</td>
              <td><button className="btn sm" onClick={() => setGot(mod.name)}>Download</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      {got && <p role="status">{got} is a demo entry, so there is no file yet.</p>}
    </div>
  );

  return (
    <Panel title="Popular mods">
      {sidebar ? (
        <div className="mods-layout">
          <aside className="mods-sidebar">
            <div className="mods-sidebar-head">Search &amp; sort</div>
            <div className="mods-search">
              <input
                type="search"
                placeholder="Search mods"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search mods"
              />
            </div>
            <h3>Categories</h3>
            {CATEGORIES.map((entry) => (
              <button
                key={entry}
                type="button"
                className={`cat${category === entry ? " on" : ""}`}
                aria-pressed={category === entry}
                onClick={() => setCategory(entry)}
              >
                {entry}
              </button>
            ))}
            <h3>Tags</h3>
            {TAGS.map((entry) => (
              <label className="check-row" key={entry}>
                <input type="checkbox" checked={tags.includes(entry)} onChange={() => toggleTag(entry)} />
                {entry}
              </label>
            ))}
            <h3>Sort by</h3>
            <div className="sort-row">
              <label htmlFor="mod-sort">Sort</label>
              <select id="mod-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
                <option>Newest</option>
                <option>Most popular</option>
                <option>Top rated</option>
              </select>
            </div>
            <button type="button" className="clear-filters" onClick={clearFilters} disabled={!hasFilters}>
              Clear filters
            </button>
          </aside>
          <div className="mods-content">
            <div className="creations-tool">
              <h2>Featured mods</h2>
              <span>{visible.length} items</span>
            </div>
            {results}
          </div>
        </div>
      ) : (
        <>
          {results}
        </>
      )}
    </Panel>
  );
}