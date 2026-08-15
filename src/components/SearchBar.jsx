import React from "react";
import searchIcon from "../assets/search.png";

const SearchBar = ({ city, setCity, onSearch, loading }) => {
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedCity = city.trim();

    if (!trimmedCity) return;

    onSearch(trimmedCity);
  };

  return (
    <form className="search-wrapper" onSubmit={handleSearch}>
      <div className="search-box">
        <img src={searchIcon} alt="Search" />

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          autoComplete="off"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;