import { useState, useCallback, useEffect } from "react";
import type { Creation } from "../api/types.ts";
import { loadAllCreations, resetAllCreationsCache } from "../api/creations.ts";

interface UseCreationsReturn {
  creations: Creation[];
  status: "idle" | "loading" | "ready";
  error: string | null;
  load: () => Promise<void>;
  reload: () => Promise<void>;
}

export function useCreations({
  initial = false,
  viewType = "NEWEST",
}: {
  initial?: boolean;
  viewType?: string;
} = {}): UseCreationsReturn {
  const [creations, setCreations] = useState<Creation[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (): Promise<void> => {
    setStatus("loading");
    try {
      const all = await loadAllCreations(viewType);
      setCreations(all);
      setError(null);
      setStatus("ready");
    } catch {
      setError("Could not load creations.");
      setStatus("ready");
    }
  }, [viewType]);

  const reload = useCallback(async (): Promise<void> => {
    resetAllCreationsCache();
    await load();
  }, [load]);

  useEffect(() => {
    if (!initial) {
      setStatus("idle");
      return;
    }
    load();
  }, [load, initial]);

  return { creations, status, error, load, reload };
}
