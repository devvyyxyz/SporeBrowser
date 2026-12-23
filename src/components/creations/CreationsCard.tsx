import type { Creation } from "../../api/types.ts";
import { Link } from "react-router-dom";
import creatureSprite from "../../assets/Sprites/cropped/creature.png";
import buildingSprite from "../../assets/Sprites/cropped/building.png";
import landVehicleSprite from "../../assets/Sprites/cropped/land-vehicle.png";
import airSprite from "../../assets/Sprites/cropped/air.png";
import waterSprite from "../../assets/Sprites/cropped/water.png";
import spaceshipSprite from "../../assets/Sprites/cropped/spaceship.png";
import adventureSprite from "../../assets/Sprites/cropped/adventure.png";
import captainSprite from "../../assets/Sprites/cropped/captain.png";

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

function ratingStars(rating: number): string {
  const clamped = Math.max(0, Math.min(5, rating));
  const full = Math.floor(clamped);
  const half = clamped % 1 >= 0.5 ? 1 : 0;
  const empty = Math.max(0, 5 - full - half);
  return "★".repeat(full) + (half ? "☆" : "") + "☆".repeat(empty);
}

function getTypeSprite(creation: Creation): string {
  if (creation.type === "creature" && creation.stage === "space") {
    return adventureSprite;
  }
  if (creation.type === "vehicle" && creation.stage === "space") {
    return spaceshipSprite;
  }
  return TYPE_SPRITES[creation.type] ?? creatureSprite;
}

export default function CreationsCard({ creation }: CreationsCardProps) {
  const typeSprite = getTypeSprite(creation);
  return (
    <Link className="card" to={`/sporepedia/creations/${creation.id}`}>
      <img
        className="thumb"
        src={creation.imageUrl ?? "https://placehold.co/300x200/808080/ffffff?text=300x200"}
        alt={creation.name}
      />
      <div className="card-header">
        <img className="type-sprite" src={typeSprite} alt={creation.type} />
        <b>{creation.name}</b>
      </div>
      <small>by {creation.author}</small>
      <div className="card-meta">
        <span className="card-rating">{ratingStars(creation.rating)} <small>{creation.rating.toFixed(1)}</small></span>
        <span className="card-stage">{creation.stage}</span>
        {creation.requires.length > 0 && (
          <span className="card-requires">{creation.requires.join(", ")}</span>
        )}
      </div>
    </Link>
  );
}
