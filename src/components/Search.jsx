import React from "react";
import { FaSearch } from "react-icons/fa";

function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="flex flex-col items-center my-8">
     
      <h1 className="text-6xl text-[#FFCB05] mb-6 pokemon-title">POKEAPI</h1>

      {/* Buscador */}
      <div className="flex px-3 items-center w-full max-w-md bg-white rounded-full shadow-sm border  focus-within:shadow-md">
       <FaSearch className=" text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search for Pokemon name"
          className="flex-1 bg-transparent outline-none text-gray-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}

export default Search;
