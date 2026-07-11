import { useState } from "react";

function SearchBar({ searchMovies }) {

    const [search, setSearch] = useState("");

    const handleSearch = () => {

        searchMovies(search);

    };

    return (

        <div className="search-container">

            <input
                type="text"
                placeholder="Search Movies..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        handleSearch();
                    }
                }}
            />

            <button onClick={handleSearch}>
                Search
            </button>

        </div>

    );

}

export default SearchBar;