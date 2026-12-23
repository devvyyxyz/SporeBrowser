import { AlertTriangle, Loader2, RefreshCw } from "lucide-react";
import type { Mod } from "../../api/types.ts";
import ModCard from "./ModCard.tsx";

interface ModsListProps {
  mods: Mod[];
  visible: Mod[];
  allVisibleLength: number;
  hasMore: boolean;
  status: "idle" | "loading" | "refreshing" | "ready";
  error: string | null;
  partial: boolean;
  total: number;
  scanned: number;
  errors: number;
  progress: { done: number; total: number } | null;
  hasFilters: boolean;
  onRetry: () => void;
  onClearFilters: () => void;
  onDownload: (mod: Mod) => void;
  onLoadMore: () => void;
}

export default function ModsList({
  mods,
  visible,
  allVisibleLength,
  hasMore,
  status,
  error,
  partial,
  total,
  scanned,
  errors,
  progress,
  hasFilters,
  onRetry,
  onClearFilters,
  onDownload,
  onLoadMore,
}: ModsListProps) {
  const isLoading = status === "loading" || (status === "refreshing" && mods.length === 0);
  const allLoaded = mods.length > 0;
  const showEmpty = allLoaded && allVisibleLength === 0 && !isLoading && !error;

  const loadingOrEmpty = isLoading ? (
    <div className="mods-loading" role="status">
      <Loader2 size={22} className="mods-spinner" aria-hidden="true" />
      <p>
        {progress
          ? `Fetching mod info ${progress.done} of ${progress.total}...`
          : "Loading community mods..."}
      </p>
    </div>
  ) : error && mods.length === 0 ? (
    <div className="mods-error" role="alert">
      <AlertTriangle size={22} aria-hidden="true" />
      <div>
        <h3>Could not load mods</h3>
        <p>{error}</p>
        <button type="button" className="btn sm" onClick={onRetry}>
          <RefreshCw size={16} aria-hidden="true" />
          Try again
        </button>
      </div>
    </div>
  ) : showEmpty ? (
    <div className="mods-empty">
      <p>{hasFilters ? "No mods match your filters." : "No mods found."}</p>
      {hasFilters && (
        <button type="button" className="btn sm" onClick={onClearFilters}>
          Clear filters
        </button>
      )}
    </div>
  ) : null;

  const showBanner = mods.length > 0 && (partial || error || errors > 0);

  return (
    <>
      {showBanner && (
        <div className="mods-banner" role="status">
          {partial
            ? `Showing ${mods.length} of ${total} mods; the update stopped early after ${scanned} repositories.`
            : error
              ? `${error} Showing the last successful list.`
              : "Some repositories could not be read."}
        </div>
      )}
      {loadingOrEmpty ?? (
        <>
          <div className="mods-list">
            {visible.map((mod) => (
              <ModCard key={mod.unique} mod={mod} onDownload={onDownload} />
            ))}
          </div>
          {hasMore && visible.length > 0 && (
            <button type="button" className="btn sm mods-load-more" onClick={onLoadMore}>
              Load more
            </button>
          )}
        </>
      )}
    </>
  );
}
