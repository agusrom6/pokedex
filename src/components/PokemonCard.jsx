import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();

function PokemonCard({ pokemonData }) {
  if (!pokemonData) {
    return <h1 className="text-center">Cargando pokemon...</h1>;
  }

  const typeColors = {
    grass: "bg-green-500",
    fire: "bg-red-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400 text-black",
    bug: "bg-lime-600",
    poison: "bg-purple-600",
    ground: "bg-yellow-700",
    rock: "bg-gray-600",
    psychic: "bg-pink-500",
    ghost: "bg-indigo-700",
    ice: "bg-cyan-400 text-black",
    dragon: "bg-indigo-800",
    dark: "bg-gray-800",
    fairy: "bg-pink-300 text-black",
    normal: "bg-gray-400 text-black",
    fighting: "bg-orange-700",
    flying: "bg-sky-400",
    steel: "bg-slate-500",
  };

  return (
    <div
      className="border border-yellow-200 rounded-lg p-4 m-3 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 bg-white"
      data-aos="zoom-in-left"
    >
      <img
        src={
          pokemonData.sprites.other["official-artwork"].front_default ||
          pokemonData.sprites.front_default
        }
        alt="pokemonimage"
        className="w-full h-50 object-contain mb-4"
      />
      <div>
        <p className="text-sm text-gray-500">#{pokemonData.id}</p>
        <h2 className="text-2xl font-semibold text-gray-800 capitalize">
          {pokemonData.name}
        </h2>
        <div className="flex gap-2 mt-2 mb-4">
          {pokemonData.types.map((t, index) => (
            <span
              key={index}
              className={`px-3 py-1 gap-2 text-sm rounded-md text-white ${
                typeColors[t.type.name]
              }`}
            >
              {t.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;
