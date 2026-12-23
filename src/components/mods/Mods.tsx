import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import Panel from "../Panel.jsx";
import { useMods } from "../../hooks/useMods.ts";
import type { Mod } from "../../api/types.ts";
import ModsFilters from "./ModsFilters.tsx";
import ModsList from "./ModsList.tsx";
import DownloadDialog from "./DownloadDialog.tsx";

interface ModsProps {
  sidebar?: boolean;
}

const PAGE_SIZE = 10;

export default function Mods({ sidebar = false }: ModsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") ?? "");
  const [sort, setSort] = useState("downloads");
  const [onlyDownloadable, setOnlyDownloadable] = useState(false);
  const [activeMod, setActiveMod] = useState<Mod | null>(null);
  const [loadedCount, setLoadedCount] = useState(PAGE_SIZE);
  const { mods, status, error, partial, total, scanned, errors, progress, lastUpdated, load } = useMods({ initial: true });

  const updateQuery = useCallback((value: string) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set("search", value);
    else next.delete("search");
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const clearFilters = useCallback(() => {
    setQuery("");
    setSort("downloads");
    setOnlyDownloadable(false);
    const next = new URLSearchParams(searchParams);
    next.delete("search");
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    setLoadedCount(PAGE_SIZE);
  }, [query, sort, onlyDownloadable]);

  const trimmedQuery = query.trim();
  const isUserSearch = /^user:.+/i.test(trimmedQuery);
  const authorFilter = isUserSearch ? trimmedQuery.slice(5).trim().toLowerCase() : "";
  const textFilter = isUserSearch ? "" : trimmedQuery.toLowerCase();

  const allVisible = useMemo(() => {
    const items = mods.filter((mod) => {
      if (onlyDownloadable && !mod.downloadUrl) return false;
      if (authorFilter && mod.author.toLowerCase() !== authorFilter) return false;
      if (textFilter) {
        const haystack = `${mod.displayName} ${mod.description} ${mod.author}`.toLowerCase();
        if (!haystack.includes(textFilter)) return false;
      }
      return true;
    });

    const sorted = [...items];
    if (sort === "newest") {
      sorted.sort((a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0)
        || a.displayName.localeCompare(b.displayName));
    } else if (sort === "name") {
      sorted.sort((a, b) => a.displayName.localeCompare(b.displayName));
    } else {
      sorted.sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0)
        || a.displayName.localeCompare(b.displayName));
    }
    return sorted;
  }, [mods, textFilter, authorFilter, sort, onlyDownloadable]);

  const visible = allVisible.slice(0, loadedCount);
  const hasMore = loadedCount < allVisible.length;

  const hasFilters = Boolean(trimmedQuery || sort !== "downloads" || onlyDownloadable);

  const summary = (
    <div className="mods-summary">
      <span>{mods.length} mods</span>
      {mods.length > 0 && lastUpdated && <span>· Updated {new Date(lastUpdated).toLocaleString()}</span>}
      {status === "refreshing" && mods.length > 0 && (
        <span className="mods-updating"><Loader2 size={13} aria-hidden="true" /> Updating</span>
      )}
      <button type="button" className="btn sm mods-refresh" onClick={() => load(true)} disabled={status === "refreshing"}>
        Refresh
      </button>
    </div>
  );

  const listProps = {
    mods,
    visible,
    allVisibleLength: allVisible.length,
    hasMore,
    status,
    error,
    partial,
    total,
    scanned,
    errors,
    progress,
    hasFilters,
    onRetry: () => load(false),
    onClearFilters: clearFilters,
    onDownload: setActiveMod,
    onLoadMore: () => setLoadedCount((prev) => prev + PAGE_SIZE),
  };

  return (
    <Panel title="Community mods">
      {mods.length === 0 && status !== "ready" ? (
        <ModsList {...listProps} />
      ) : sidebar ? (
        <div className="mods-layout">
          <ModsFilters
            query={query}
            sort={sort}
            onlyDownloadable={onlyDownloadable}
            sidebar
            hasFilters={hasFilters}
            onQueryChange={updateQuery}
            onSortChange={setSort}
            onToggleDownloadable={setOnlyDownloadable}
            onClearFilters={clearFilters}
          />
          <div className="mods-content">
            {summary}
            <ModsList {...listProps} />
          </div>
        </div>
      ) : (
        <>
          <ModsFilters
            query={query}
            sort={sort}
            onlyDownloadable={onlyDownloadable}
            sidebar={false}
            hasFilters={hasFilters}
            onQueryChange={updateQuery}
            onSortChange={setSort}
            onToggleDownloadable={setOnlyDownloadable}
            onClearFilters={clearFilters}
          />
          {summary}
          <ModsList {...listProps} />
        </>
      )}
      {activeMod && <DownloadDialog mod={activeMod} onClose={() => setActiveMod(null)} />}
    </Panel>
  );
}
