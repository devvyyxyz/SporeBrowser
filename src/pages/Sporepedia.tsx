import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Creations from "../components/creations/Creations.tsx";
import CreationsCard from "../components/creations/CreationsCard.tsx";
import solarSystemBg from "../assets/backgrounds/SolarSystem.png";
import { fetchSporeCreations } from "../api/spore.ts";
import type { Creation } from "../api/types.ts";

export default function Sporepedia() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [featured, setFeatured] = useState<Creation | null>(null);
  const [trending, setTrending] = useState<Creation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [heroQuery, setHeroQuery] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetchSporeCreations({ viewType: "FEATURED", length: 1 }),
      fetchSporeCreations({ viewType: "TOP_RATED", length: 6 }),
    ]).then(([featuredResult, trendingResult]) => {
      setFeatured(featuredResult.creations[0] ?? null);
      setTrending(trendingResult.creations);
      setError(featuredResult.error || trendingResult.error);
      setLoading(false);
    });
  }, []);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const q = (formData.get("q") as string)?.trim();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    setSearchParams(params, { replace: true });
    navigate(`/sporepedia?${params.toString()}`);
  };

  if (loading) {
    return (
      <>
        <PageHero
          title="Sporepedia"
          text="Explore creatures, buildings, and vehicles from the community."
          backgroundImage={`url(${solarSystemBg})`}
        />
        <Creations sidebar title="" />
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Sporepedia"
        text="Explore creatures, buildings, and vehicles from the community."
        backgroundImage={`url(${solarSystemBg})`}
      >
        <form className="hero-search" onSubmit={handleSearch}>
          <input
            type="search"
            name="q"
            placeholder="Search creations…"
            value={heroQuery}
            onChange={(event) => setHeroQuery(event.target.value)}
            aria-label="Search creations"
          />
          <button type="submit" className="search-icon" aria-label="Search">
            🔍
          </button>
        </form>
      </PageHero>

      {trending.length > 0 && (
        <section className="trending-section">
          <h2 className="section-title">Trending</h2>
          <div className="trending-grid">
            {trending.map((creation) => (
              <CreationsCard key={creation.id} creation={creation} />
            ))}
          </div>
        </section>
      )}

      <Creations sidebar title="Newest in the Sporepedia" />
    </>
  );
}
