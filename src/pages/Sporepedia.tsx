import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import SporepediaHero from "../components/SporepediaHero.jsx";
import Creations from "../components/creations/Creations.tsx";
import CreationCards from "../components/creations/CreationCards.tsx";
import solarSystemBg from "../assets/backgrounds/SolarSystem.png";
import { fetchSporeCreations } from "../api/spore.ts";
import type { Creation } from "../api/types.ts";

const toHeroFeatured = (creation: Creation) => ({
  number: creation.id,
  name: creation.name,
  creator: creation.author,
  description: creation.description ?? "Explore this creation from the community.",
  image: creation.imageUrl ?? "",
  href: `/sporepedia/creations/${creation.id}`,
  rating: creation.rating,
});

export default function Sporepedia() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [featured, setFeatured] = useState<Creation | null>(null);
  const [trending, setTrending] = useState<Creation[]>([]);

  const handleSearch = (q: string) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    navigate(`/sporepedia?${params.toString()}`);
  };

  useEffect(() => {
    Promise.all([
      fetchSporeCreations({ viewType: "FEATURED", length: 1 }),
      fetchSporeCreations({ viewType: "TOP_RATED", length: 6 }),
    ]).then(([featuredResult, trendingResult]) => {
      setFeatured(featuredResult.creations[0] ?? null);
      setTrending(trendingResult.creations);
    });
  }, []);

  return (
    <>
      <SporepediaHero
        image={solarSystemBg}
        featured={featured ? toHeroFeatured(featured) : undefined}
        initialQuery={searchParams.get("q") ?? ""}
        key={searchParams.get("q") ?? ""}
        badge={
          featured
            ? `${featured.type.charAt(0).toUpperCase()}${featured.type.slice(1)} of the day`
            : "Creature of the day"
        }
        onSearch={handleSearch}
      />

      {trending.length > 0 && (
        <CreationCards
          items={trending.map((c) => ({
            name: c.name,
            creator: c.author,
            image: c.imageUrl ?? undefined,
            href: `/sporepedia/creations/${c.id}`,
            type: c.type,
            stage: c.stage,
          }))}
          title="Trending"
          seeMoreHref="/creations"
        />
      )}

      <Creations sidebar title="Newest in the Sporepedia" />
    </>
  );
}
