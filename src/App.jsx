import { useState, useEffect } from "react";
import PokemonCard from "./components/PokemonCard";
import SearchBar from "./components/Search";

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const BASE_URL = "https://pokeapi.co/api/v2/pokemon/";

  const fetchAllPokemons = async () => {
    try {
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
    }
  };

  useEffect(() => {
    fetchAllPokemons();
  }, []);

  // Filtrar pokemones por nombre
  const filteredPokemons = pokemonData.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredPokemons.map((pokemon, index) => (
          <PokemonCard key={index} pokemonData={pokemon} />
          
        ))}
      </div>
    </>
  );
}

export default App;
