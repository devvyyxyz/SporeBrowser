import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import Creations from "../components/creations/Creations.tsx";
import CreationsCard from "../components/creations/CreationsCard.tsx";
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
          buttonLabel="Publish a creation"
          buttonTo="/publish"
        />
        <Creations sidebar title="" />
      </>
    );
  }

  return (
    <>
      <section className="sporepedia-hero">
        <div className="sporepedia-hero-content">
          <h1>Sporepedia</h1>
          <p>Explore creatures, buildings, and vehicles from the community.</p>
          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="search"
              name="q"
              placeholder="Search creations…"
              value={heroQuery}
              onChange={(event) => setHeroQuery(event.target.value)}
              aria-label="Search creations"
            />
            <button type="submit" className="btn sm">Search</button>
          </form>
          <Link className="btn" to="/publish">
            Publish a creation
          </Link>
        </div>
        {featured && !error && (
          <div className="sporepedia-hero-featured">
            <div className="featured-badge">Featured</div>
            <img
              className="featured-thumb"
              src={featured.imageUrl ?? "https://placehold.co/400x300/808080/ffffff?text=400x300"}
              alt={featured.name}
            />
            <div className="featured-info">
              <h2>{featured.name}</h2>
              <small>by {featured.author}</small>
              <Link className="btn sm" to={`/sporepedia/creations/${featured.id}`}>
                View details
              </Link>
            </div>
          </div>
        )}
        {error && (
          <div className="sporepedia-hero-error">
            <p>Could not load featured creation.</p>
            <button className="btn sm" type="button" onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        )}
      </section>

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
