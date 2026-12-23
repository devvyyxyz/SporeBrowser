import type { Creation } from "../../api/types.ts";
import { Link } from "react-router-dom";

interface CreationsCardProps {
  creation: Creation;
}

function ratingStars(rating: number): string {
  const clamped = Math.max(0, Math.min(5, rating));
  const full = Math.floor(clamped);
  const half = clamped % 1 >= 0.5 ? 1 : 0;
  const empty = Math.max(0, 5 - full - half);
  return "★".repeat(full) + (half ? "☆" : "") + "☆".repeat(empty);
}

export default function CreationsCard({ creation }: CreationsCardProps) {
  return (
    <Link className="card" to={`/sporepedia/creations/${creation.id}`}>
      <img
        className="thumb"
        src={creation.imageUrl ?? "https://placehold.co/300x200/808080/ffffff?text=300x200"}
        alt={creation.name}
      />
      <b>{creation.name}</b>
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
