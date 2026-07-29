import { useState, useEffect } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/Search";

const POKEMON_TYPES = [
  "all", "fire", "water", "grass", "electric", "psychic",
  "ice", "dragon", "dark", "fairy", "fighting", "ghost",
  "ground", "rock", "poison", "bug", "normal", "steel", "flying",
];

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeType, setActiveType] = useState("all");
  const [loading, setLoading] = useState(true);

  const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

  useEffect(() => {
    const fetchAllPokemons = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${BASE_URL}?limit=50&offset=0`);
        const data = await response.json();

        const detailedPromises = data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          return res.json();
        });

        const detailedData = await Promise.all(detailedPromises);
        setPokemonData(detailedData);
      } catch (error) {
        console.error("Error fetching Pokémon data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPokemons();
  }, []);

  const filteredPokemons = pokemonData.filter((pokemon) => {
    const matchesSearch = pokemon.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesType =
      activeType === "all" ||
      pokemon.types.some((t) => t.type.name === activeType);
    return matchesSearch && matchesType;
  });

  const skeletonCount = 12;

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
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-pk-dark-4 scrollbar-track-transparent">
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
          {loading
            ? Array.from({ length: skeletonCount }).map((_, i) => (
                <PokemonCard key={`skeleton-${i}`} pokemonData={null} />
              ))
            : filteredPokemons.map((pokemon, index) => (
                <PokemonCard
                  key={pokemon.id}
                  pokemonData={pokemon}
                  index={index}
                />
              ))}
        </div>

        {!loading && filteredPokemons.length === 0 && (
          <div className="text-center py-20">
            <p className="text-pk-text-muted text-lg">No Pokémon found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
