import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Footer from "./components/Footer";

import { fetchMovies } from "./services/api";

function App() {

  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const searchMovies = async (movieName) => {

    if (movieName.trim() === "") return;

    setLoading(true);

    setError("");

    const data = await fetchMovies(movieName);

    if (data.Response === "True") {

      setMovies(data.Search);

    } else {

      setMovies([]);

      setError(data.Error);

    }

    setLoading(false);

  };

  return (

    <>
      <Navbar />

      <SearchBar searchMovies={searchMovies} />

      {loading && <h2>Loading...</h2>}

      {!loading && error && <h2>{error}</h2>}

      {!loading && !error && <MovieList movies={movies} />}

      <Footer />
    </>

  );

}

export default App;