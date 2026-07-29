import { FaSearch } from "react-icons/fa";

function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto px-4">
      <div className="relative mb-8 w-full group">
        <div className="absolute -inset-1 bg-gradient-to-r from-pk-glow-subtle via-pk-gold/20 to-pk-glow-subtle rounded-2xl blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />
        <div className="relative flex items-center w-full bg-pk-dark-3 border border-pk-border rounded-xl px-5 py-3 transition-all duration-300 focus-within:border-pk-gold focus-within:shadow-[0_0_20px_rgba(232,214,91,0.2)]">
          <FaSearch className="text-pk-text-secondary mr-3 text-lg shrink-0" />
          <input
            type="text"
            placeholder="Search Pokémon..."
            className="flex-1 bg-transparent outline-none text-white placeholder-pk-text-muted text-lg font-light"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default Search;
