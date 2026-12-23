import type { Creation } from "../../api/types.ts";
import creatureSprite from "../../assets/Sprites/cropped/creature.png";
import buildingSprite from "../../assets/Sprites/cropped/building.png";
import landVehicleSprite from "../../assets/Sprites/cropped/land-vehicle.png";
import airSprite from "../../assets/Sprites/cropped/air.png";
import waterSprite from "../../assets/Sprites/cropped/water.png";
import spaceshipSprite from "../../assets/Sprites/cropped/spaceship.png";
import adventureSprite from "../../assets/Sprites/cropped/adventure.png";
import captainSprite from "../../assets/Sprites/cropped/captain.png";

interface TrendingItem {
  name: string;
  creator: string;
  image?: string;
  href: string;
  type?: "creature" | "building" | "vehicle";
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

const TYPE_SPRITES: Record<string, string> = {
  creature: creatureSprite,
  building: buildingSprite,
  vehicle: landVehicleSprite,
};

const STAGE_SPRITES: Record<string, string> = {
  cell: creatureSprite,
  creature: creatureSprite,
  tribe: buildingSprite,
  civilization: buildingSprite,
  space: spaceshipSprite,
};

function getTypeSprite(type: string, stage: string): string {
  if (type === "creature" && stage === "space") return adventureSprite;
  if (type === "vehicle" && stage === "space") return spaceshipSprite;
  return TYPE_SPRITES[type] ?? creatureSprite;
}

function tilt(e: React.MouseEvent<HTMLAnchorElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(600px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
}

const reset = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.currentTarget.style.transform = "";
};

export default function CreationCards({ items = DEFAULT_SAMPLE, title = "Most popular new", seeMoreHref = "#" }: CreationCardsProps) {
  return (
    <section className="cc">
      <style>{css}</style>
      <header className="cc-head">
        <h2><span className="cc-orb" aria-hidden="true">★</span>{title}</h2>
        <a className="cc-more" href={seeMoreHref}>See more ▸</a>
      </header>
      <ul className="cc-grid">
        {items.map((c) => (
          <li key={c.name + c.creator}>
            <a className="cc-card" href={c.href} title={`${c.name} by ${c.creator}`} onMouseMove={tilt} onMouseLeave={reset}>
              <span className="cc-name">{c.name}</span>
              <span className="cc-by">by {c.creator}</span>
              <span className="cc-stage">
                {c.image ? <img src={c.image} alt={c.name} /> : <span className="cc-empty" aria-hidden="true">?</span>}
                <img
                  className="cc-type-icon"
                  src={getTypeSprite(c.type ?? "creature", c.stage ?? "creature")}
                  alt={c.type ? `${c.type} icon` : "creation icon"}
                />
              </span>
            </a>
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
.cc-card{position:relative;display:block;overflow:hidden;text-align:center;text-decoration:none;border-radius:12px;border:none;background:rgba(255,255,255,.35);backdrop-filter:blur(12px) saturate(160%);-webkit-backdrop-filter:blur(12px) saturate(160%);box-shadow:0 4px 8px rgba(10,60,120,.15);transition:transform .12s,box-shadow .2s}
.cc-card:hover,.cc-card:focus-visible{box-shadow:0 0 0 2px #bfe6ff,0 0 16px #46b4ff;outline:none}
.cc-card::after{content:"";position:absolute;top:0;bottom:0;left:-80%;width:50%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.75),transparent);pointer-events:none}
.cc-card:hover::after{left:130%;transition:left .6s}
.cc-name,.cc-by{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:5px 8px}
.cc-name{color:#fff;font-weight:bold;font-size:14px;background:rgba(12,63,131,.65);text-shadow:0 1px 2px #001d45}
.cc-by{color:#0b5ed7;font-size:12px;font-weight:bold;background:rgba(255,255,255,.55);border-bottom:1px solid #8dbfe6}
.cc-stage{position:relative;display:grid;place-items:center;aspect-ratio:1;background:radial-gradient(ellipse 60% 12% at 50% 86%,rgba(20,70,120,.3),transparent),radial-gradient(circle at 50% 40%,#fff 40%,#d6ecfc)}
.cc-stage img{width:88%;height:88%;object-fit:contain}
.cc-empty{font-size:48px;font-weight:bold;color:#a9cdea}
.cc-badge{position:absolute;left:6px;bottom:6px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:rgba(255,255,255,.85);border:1px solid #9dc4e0;box-shadow:0 1px 2px #0004}
.cc-badge img{width:18px;height:18px;object-fit:contain}
@media (prefers-reduced-motion:reduce){.cc-card,.cc-card::after{transition:none}.cc-card::after{display:none}}
`;
