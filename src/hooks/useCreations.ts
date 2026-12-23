import { useState, useCallback, useEffect } from "react";
import type { Creation, CreationsPageResult } from "../api/types.ts";
import { loadCreations } from "../api/creations.ts";

interface UseCreationsReturn {
  creations: Creation[];
  status: "idle" | "loading" | "ready";
  error: string | null;
  total: number;
  load: (force?: boolean) => Promise<void>;
}

export function useCreations({ initial = false }: { initial?: boolean } = {}): UseCreationsReturn {
  const [creations, setCreations] = useState<Creation[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const load = useCallback(async (force = false): Promise<void> => {
    setStatus("loading");
    try {
      const result: CreationsPageResult = await loadCreations({ force });
      setCreations(result.creations);
      setTotal(result.total);
      setError(result.error ?? null);
      setStatus("ready");
    } catch {
      setError("Could not load creations.");
      setStatus("ready");
    }
  }, []);

  useEffect(() => {
    if (!initial) {
      setStatus("idle");
      return;
    }
    load(false);
  }, [load, initial]);

  return { creations, status, error, total, load };
}
