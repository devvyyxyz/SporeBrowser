import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchSporeAssetById } from "../api/spore.ts";
import type { SporeAsset } from "../api/spore.ts";

export default function CreationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [asset, setAsset] = useState<SporeAsset | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setError("No creation ID provided.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    fetchSporeAssetById({ assetId: id }).then((result) => {
      setAsset(result.asset ?? null);
      setError(result.error ?? null);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <section className="panel">
        <h2 className="neo-header">Loading creation...</h2>
        <p>Please wait while we fetch the creation details.</p>
        <button className="btn" type="button" onClick={() => navigate("/sporepedia")}>
          Back to Sporepedia
        </button>
      </section>
    );
  }

  if (error || !asset) {
    return (
      <section className="panel">
        <h2 className="neo-header">Creation not found</h2>
        <p>{error ?? "The creation you requested could not be loaded."}</p>
        <button className="btn" type="button" onClick={() => navigate("/sporepedia")}>
          Back to Sporepedia
        </button>
      </section>
    );
  }

  const tags = (asset.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);
  const stageLabel = asset.type ? asset.type.charAt(0).toUpperCase() + asset.type.slice(1).toLowerCase() : "Unknown";

  return (
    <section className="panel">
      <div className="detail-header">
        <Link className="btn sm" type="button" to="/sporepedia">
          ← Back to Sporepedia
        </Link>
        <h1 className="neo-header">{asset.name}</h1>
      </div>
      <div className="detail-body">
        <img
          className="detail-thumb"
          src={asset.image ?? asset.thumb ?? "https://placehold.co/400x300/808080/ffffff?text=400x300"}
          alt={asset.name}
        />
        <div className="detail-info">
          <small>by {asset.author}</small>
          <span className="detail-stage">{stageLabel}</span>
          {asset.parent && <span className="detail-parent">Parent: {asset.parent}</span>}
          <div className="detail-rating">
            <span className="detail-rating-label">Rating</span>
            <span className="detail-rating-value">{Number(asset.rating).toFixed(1)} / 10</span>
          </div>
          {tags.length > 0 && (
            <div className="detail-tags">
              <span className="detail-tags-label">Tags</span>
              {tags.map((tag) => (
                <span key={tag} className="detail-tag">{tag}</span>
              ))}
            </div>
          )}
          {asset.description && (
            <div className="detail-description">
              <h3>Description</h3>
              <p>{asset.description}</p>
            </div>
          )}
          <div className="detail-meta">
            <span>Created: {asset.created ?? "Unknown"}</span>
            <span>ID: {asset.id}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
