import type { Creation } from "../../api/types.ts";
import CreationCardTile from "./CreationCardTile.tsx";

interface CreationsCardProps {
  creation: Creation;
}

export default function CreationsCard({ creation }: CreationsCardProps) {
  return (
    <CreationCardTile
      name={creation.name}
      creator={creation.author}
      image={creation.imageUrl ?? undefined}
      href={`/sporepedia/creations/${creation.id}`}
      type={creation.type}
      stage={creation.stage}
    />
  );
}