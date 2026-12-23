import { useState, useCallback, useEffect } from "react";
import type { Creation, CreationsPageResult } from "../api/types.ts";
import { loadCreations } from "../api/creations.ts";

interface UseCreationsReturn {
  creations: Creation[];
  status: "idle" | "loading" | "ready";
  error: string | null;
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
  load: (force?: boolean) => Promise<void>;
  setPage: (page: number) => void;
}

export function useCreations({
  initial = false,
  page = 1,
  perPage = 16,
}: {
  initial?: boolean;
  page?: number;
  perPage?: number;
} = {}): UseCreationsReturn {
  const [creations, setCreations] = useState<Creation[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(page);
  const [perPageSize, setPerPageSize] = useState(perPage);
  const [totalPages, setTotalPages] = useState(1);

  const startIndex = (currentPage - 1) * perPageSize;

  const load = useCallback(async (force = false): Promise<void> => {
    setStatus("loading");
    try {
      const result: CreationsPageResult = await loadCreations({ force, startIndex, length: perPageSize, page: currentPage });
      setCreations(result.creations);
      setTotal(result.total);
      setError(result.error ?? null);
      setStatus("ready");
      setTotalPages(result.totalPages);
    } catch {
      setError("Could not load creations.");
      setStatus("ready");
    }
  }, [currentPage, perPageSize, startIndex]);

  const setPage = useCallback((nextPage: number) => {
    setCurrentPage(Math.max(1, Math.min(nextPage, totalPages)));
  }, [totalPages]);

  useEffect(() => {
    if (!initial) {
      setStatus("idle");
      return;
    }
    load(false);
  }, [load, initial]);

  return { creations, status, error, total, page: currentPage, perPage: perPageSize, totalPages, load, setPage };
}
