import { useRef, useEffect, useState, useMemo } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/Search";
import { usePokemonInfinite } from "./hooks/usePokemonInfinite";

const POKEMON_TYPES = [
  "all", "fire", "water", "grass", "electric", "psychic",
  "ice", "dragon", "dark", "fairy", "fighting", "ghost",
  "ground", "rock", "poison", "bug", "normal", "steel", "flying",
];

const SKELETON_COUNT = 12;
const SENTINEL_ID = "scroll-sentinel";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeType, setActiveType] = useState("all");

  const { pokemon, loading, error, hasMore, loadMore, retry } =
    usePokemonInfinite();

  const sentinelRef = useRef(null);
  const isInitialLoad = loading && pokemon.length === 0;

  useEffect(() => {
    if (!hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "400px" }
    );

    const el = sentinelRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore, loading, loadMore]);

  const filteredPokemons = useMemo(
    () =>
      pokemon.filter((p) => {
        const matchesSearch = p.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const matchesType =
          activeType === "all" ||
          p.types.some((t) => t.type.name === activeType);
        return matchesSearch && matchesType;
      }),
    [pokemon, searchTerm, activeType]
  );

  return (
    <div className="min-h-screen pb-16">
      <header className="pt-12 pb-6 text-center">
        <h1 className="font-display text-5xl md:text-6xl tracking-wide text-pk-gold drop-shadow-[0_0_20px_rgba(232,214,91,0.2)]">
          POKÉDEX
        </h1>
        <p className="text-pk-text-muted text-sm mt-2 font-light tracking-widest uppercase">
          National Database
        </p>
      </header>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="max-w-6xl mx-auto px-4 mb-8">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {POKEMON_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`relative px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 shrink-0 ${
                activeType === type
                  ? "bg-pk-gold/10 text-pk-gold border-pk-gold shadow-[0_0_15px_rgba(232,214,91,0.15)]"
                  : "bg-pk-dark-3 text-pk-text-secondary border-pk-border hover:border-pk-gold/40 hover:text-pk-text-primary"
              }`}
            >
              <span className="capitalize">{type}</span>
              {activeType === type && (
                <span className="absolute -inset-0.5 rounded-lg border border-pk-gold/30 animate-glow-pulse pointer-events-none" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
          {isInitialLoad
            ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <PokemonCard key={`skeleton-${i}`} index={i} />
              ))
            : filteredPokemons.map((pokemon, index) => (
                <PokemonCard
                  key={pokemon.id}
                  pokemonData={pokemon}
                  index={index}
                />
              ))}
        </div>

        {error && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="bg-pk-dark-3 border border-red-500/30 rounded-xl px-6 py-4 text-center max-w-md">
              <p className="text-red-400 text-sm mb-3">{error}</p>
              <button
                onClick={retry}
                className="px-5 py-2 text-sm font-medium rounded-lg border border-pk-gold text-pk-gold bg-pk-dark-3 hover:bg-pk-gold/10 transition-all duration-200"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {!error && !isInitialLoad && filteredPokemons.length === 0 && (
          <div className="text-center py-20">
            <p className="text-pk-text-muted text-lg">No Pokémon found</p>
          </div>
        )}

        {!error && !isInitialLoad && loading && (
          <div className="flex justify-center py-10">
            <div className="flex items-center gap-3 text-pk-text-muted">
              <span className="w-2 h-2 bg-pk-gold rounded-full animate-ping" />
              <span className="text-sm font-light tracking-wider">Loading more Pokémon...</span>
            </div>
          </div>
        )}

        {hasMore && !error && !isInitialLoad && (
          <div
            id={SENTINEL_ID}
            ref={sentinelRef}
            className="h-4"
          />
        )}
      </div>
    </div>
  );
}

export default App;
