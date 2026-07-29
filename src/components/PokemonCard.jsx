const typeColors = {
  grass: "bg-emerald-500",
  fire: "bg-red-500",
  water: "bg-blue-500",
  electric: "bg-amber-400 text-black",
  bug: "bg-lime-600",
  poison: "bg-purple-600",
  ground: "bg-yellow-700",
  rock: "bg-stone-600",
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

function PokemonCard({ pokemonData, index = 0 }) {
  if (!pokemonData) {
    return (
      <div className="bg-pk-dark-3 border border-pk-border rounded-2xl p-5 animate-pulse">
        <div className="w-full aspect-square bg-pk-dark-4 rounded-xl mb-4 skeleton-pulse" />
        <div className="h-4 bg-pk-dark-4 rounded w-1/4 mb-2 skeleton-pulse" />
        <div className="h-6 bg-pk-dark-4 rounded w-3/4 mb-3 skeleton-pulse" />
        <div className="flex gap-2">
          <div className="h-6 bg-pk-dark-4 rounded-full w-16 skeleton-pulse" />
          <div className="h-6 bg-pk-dark-4 rounded-full w-16 skeleton-pulse" />
        </div>
      </div>
    );
  }

  const imgUrl =
    pokemonData.sprites.other["official-artwork"].front_default ||
    pokemonData.sprites.front_default;

  return (
    <div
      className="group relative bg-pk-dark-3 border border-pk-border rounded-2xl p-5 transition-all duration-250 hover:scale-[1.03] hover:border-pk-gold hover:shadow-[0_0_30px_rgba(232,214,91,0.15)]"
      style={{
        animation: `fade-in-up 0.5s ease-out ${index * 0.05}s both`,
      }}
    >
      <div className="absolute top-0 left-5 right-5 h-[2px] bg-gradient-to-r from-transparent via-pk-gold/60 to-transparent rounded-full" />

      <div className="w-full aspect-square bg-pk-dark-4 rounded-xl flex items-center justify-center mb-4 overflow-hidden">
        <img
          src={imgUrl}
          alt={pokemonData.name}
          className="w-4/5 h-4/5 object-contain drop-shadow-[0_0_12px_rgba(232,214,91,0.1)] group-hover:drop-shadow-[0_0_20px_rgba(232,214,91,0.25)] transition-all duration-250"
        />
      </div>

      <p className="text-pk-text-muted text-xs font-medium tracking-wider mb-1">
        #{String(pokemonData.id).padStart(4, "0")}
      </p>

      <h2 className="text-xl font-bold text-white capitalize mb-3 leading-tight">
        {pokemonData.name}
      </h2>

      <div className="flex flex-wrap gap-2">
        {pokemonData.types.map((t, i) => (
          <span
            key={i}
            className={`px-3 py-1 text-xs font-semibold rounded-full ${typeColors[t.type.name] || "bg-gray-500"} opacity-90`}
          >
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default PokemonCard;
