import CreationCardTile from "./CreationCardTile.tsx";

interface TrendingItem {
  name: string;
  creator: string;
  image?: string;
  href: string;
  type?: "creature" | "building" | "vehicle" | "adventure";
  stage?: "cell" | "creature" | "tribe" | "civilization" | "space";
}

interface CreationCardsProps {
  items?: TrendingItem[];
  title?: string;
  seeMoreHref?: string;
}

const DEFAULT_SAMPLE: TrendingItem[] = [
  { name: "Willosaur (V9)", creator: "Mateusziquinha", href: "#" },
  { name: "Karloff", creator: "ZarksZealot", href: "#" },
  { name: "Ajkaceratops", creator: "SAMUELGAMER", href: "#" },
  { name: "We got steelhead", creator: "Thwokgaming", href: "#" },
  { name: "Godzilla (GMK)", creator: "Mateusziquinha", href: "#" },
];

export default function CreationCards({ items = DEFAULT_SAMPLE, title = "Most popular new", seeMoreHref }: CreationCardsProps) {
  return (
    <section className="cc">
      <style>{css}</style>
      <header className="cc-head">
        <h2><span className="cc-orb" aria-hidden="true">★</span>{title}</h2>
        {seeMoreHref && <a className="cc-more" href={seeMoreHref}>See more ▸</a>}
      </header>
      <ul className="cc-grid">
        {items.map((c) => (
          <li key={c.name + c.creator}>
            <CreationCardTile
              name={c.name}
              creator={c.creator}
              image={c.image}
              href={c.href}
              type={c.type}
              stage={c.stage}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

const css = `
.cc{font-family:"Trebuchet MS",Verdana,sans-serif;background:transparent;border:none;border-radius:14px;padding:12px;box-shadow:none}
.cc-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px}
.cc-head h2{display:flex;align-items:center;gap:8px;margin:0;font-size:19px;color:#0a2f66;text-shadow:0 1px 0 #cfe6fb}
.cc-orb{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:16px;background:radial-gradient(circle at 35% 25%,#d9f3ff,#2e9be8 45%,#0b4f9e)}
.cc-more{white-space:nowrap;font-size:13px;font-weight:bold;color:#fff;text-decoration:none;padding:5px 14px;border-radius:20px;border:1px solid #0b4f9e;background:linear-gradient(#8fd0ff,#3b9ae8 49%,#1c78cf 50%,#3fa4f0);text-shadow:0 -1px 0 #0b4f9e;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 2px 4px rgba(0,50,120,.3)}
.cc-more:hover{filter:brightness(1.12);box-shadow:0 0 10px #5ec2ff}
.cc-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:12px}
`;