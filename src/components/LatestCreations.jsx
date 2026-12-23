import Panel from "./Panel.jsx";

const CREATIONS = [
  { name: "Gloopasaur", by: "MossKing", type: "Creatures" },
  { name: "Sky Barge", by: "tinfoil_tom", type: "Vehicles" },
  { name: "Bubble Hall", by: "Nettle", type: "Buildings" },
  { name: "Snapjaw", by: "vex", type: "Creatures" },
  { name: "Mud Crawler", by: "oddbod", type: "Vehicles" },
  { name: "Spire of Yum", by: "Pip", type: "Buildings" },
  { name: "Fire Drake", by: "ember", type: "Creatures" },
  { name: "Hydro City", by: "aqua", type: "Buildings" },
  { name: "Star Rover", by: "comet", type: "Vehicles" },
];

export default function LatestCreations() {
  return (
    <section className="latest-panel">
      <h2 className="latest-title">Latest creations</h2>
      <div className="latest-grid">
        {CREATIONS.map((c) => (
          <article key={c.name} className="card">
            <img
              className="thumb"
              src="https://placehold.co/300x200/808080/ffffff?text=300x200"
              alt={c.name}
            />
            <b>{c.name}</b>
            <small>by {c.by}</small>
          </article>
        ))}
      </div>
    </section>
  );
}