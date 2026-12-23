import { Link } from "react-router-dom";
import type { Creation } from "../../api/types.ts";
import creatureSprite from "../../assets/Sprites/cropped/creature.png";
import buildingSprite from "../../assets/Sprites/cropped/building.png";
import landVehicleSprite from "../../assets/Sprites/cropped/land-vehicle.png";
import spaceshipSprite from "../../assets/Sprites/cropped/spaceship.png";
import adventureSprite from "../../assets/Sprites/cropped/adventure.png";

export interface CreationCardTileData {
  name: string;
  creator: string;
  image?: string;
  href: string;
  type?: Creation["type"];
  stage?: Creation["stage"];
}

const TYPE_SPRITES: Record<string, string> = {
  creature: creatureSprite,
  building: buildingSprite,
  vehicle: landVehicleSprite,
  adventure: adventureSprite,
};

function getTypeSprite(type: Creation["type"], stage: Creation["stage"]): string {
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

export default function CreationCardTile({
  name,
  creator,
  image,
  href,
  type = "creature",
  stage = "creature",
}: CreationCardTileData) {
  return (
    <Link
      className="cc-card"
      to={href}
      title={`${name} by ${creator}`}
      onMouseMove={tilt}
      onMouseLeave={reset}
    >
      <span className="cc-name">{name}</span>
      <span className="cc-by">by {creator}</span>
      <span className="cc-stage">
        {image ? <img src={image} alt={name} /> : <span className="cc-empty" aria-hidden="true">?</span>}
        <img
          className="cc-type-icon"
          src={getTypeSprite(type, stage)}
          alt={`${type} icon`}
        />
      </span>
    </Link>
  );
}