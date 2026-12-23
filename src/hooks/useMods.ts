import { useState, useCallback, useEffect, useRef } from "react";
import type { Mod, ModsPageResult } from "../api/types.ts";
import { loadMods, ModsFetchError } from "../api/mods.ts";

interface UseModsReturn {
  mods: Mod[];
  status: "idle" | "loading" | "refreshing" | "ready";
  error: string | null;
  partial: boolean;
  total: number;
  scanned: number;
  errors: number;
  progress: { done: number; total: number } | null;
  lastUpdated: number | null;
  lastUpdated: number | null;
  load: (force?: boolean) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useMods({ initial = false }: { initial?: boolean } = {}): UseModsReturn {
  const [mods, setMods] = useState<Mod[]>([]);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "refreshing" | "ready">("idle");
  const [error, setError] = useState<string | null>(null);
  const [partial, setPartial] = useState(false);
  const [total, setTotal] = useState(0);
  const [scanned, setScanned] = useState(0);
  const [errors, setErrors] = useState(0);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);

  const controllerRef = useRef<AbortController | null>(null);

  const load = useCallback(async (force = false): Promise<void> => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus("refreshing");
    setProgress(null);

    try {
      const result: ModsPageResult = await loadMods({
        force,
        signal: controller.signal,
        onProgress: ({ done, total: totalCount }) => {
          if (!controller.signal.aborted) setProgress({ done, total: totalCount });
        },
      });

      if (controller.signal.aborted) return;

      setMods(result.mods);
      setLastUpdated(result.fetchedAt);
      setError(result.error ?? null);
      setPartial(result.partial);
      setTotal(result.total);
      setScanned(result.scanned);
      setErrors(result.errors);
      setStatus("ready");
      setProgress(null);
    } catch (fetchError) {
      if (controller.signal.aborted || (fetchError as Error)?.name === "AbortError") return;
      setError(fetchError instanceof ModsFetchError ? fetchError.message : "Could not load mods.");
      setStatus("ready");
      setProgress(null);
    }
  }, []);

  useEffect(() => {
    if (!initial) {
      setStatus("idle");
      return;
    }
    load(false);
    return () => controllerRef.current?.abort();
  }, [load, initial]);

  const refresh = useCallback((): Promise<void> => load(true), [load]);

  return {
    mods,
    status,
    error,
    partial,
    total,
    scanned,
    errors,
    progress,
    lastUpdated,
    load,
    refresh,
  };
}
