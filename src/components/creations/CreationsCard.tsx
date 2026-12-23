import type { Creation } from "../../api/types.ts";

interface CreationsCardProps {
  creation: Creation;
}

export default function CreationsCard({ creation }: CreationsCardProps) {
  return (
    <article className="card">
      <img
        className="thumb"
        src={creation.imageUrl ?? "https://placehold.co/300x200/808080/ffffff?text=300x200"}
        alt={creation.name}
      />
      <b>{creation.name}</b>
      <small>by {creation.author}</small>
    </article>
  );
}
