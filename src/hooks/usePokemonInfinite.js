import { useState, useEffect, useRef, useCallback } from "react";

const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";
const BATCH_SIZE = 50;

export function usePokemonInfinite() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const offsetRef = useRef(0);
  const loadingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const listRes = await fetch(
        `${BASE_URL}?limit=${BATCH_SIZE}&offset=${offsetRef.current}`
      );
      if (!listRes.ok) throw new Error(`HTTP ${listRes.status}`);

      const listData = await listRes.json();

      if (!listData.next) setHasMore(false);

      const detailPromises = listData.results.map(async (entry) => {
        const res = await fetch(entry.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      });

      const details = await Promise.all(detailPromises);

      setPokemon((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));
        const newOnes = details.filter((d) => !existingIds.has(d.id));
        return [...prev, ...newOnes];
      });

      offsetRef.current += BATCH_SIZE;
    } catch (err) {
      setError(err.message || "Failed to load Pokémon. Try again.");
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, [hasMore]);

  useEffect(() => {
    loadMore();
  }, [loadMore]);

  const retry = useCallback(() => {
    setError(null);
    loadMore();
  }, [loadMore]);

  return { pokemon, loading, error, hasMore, loadMore, retry };
}
