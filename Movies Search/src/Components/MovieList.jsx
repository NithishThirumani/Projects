import MovieCard from "./MovieCard";

function MovieList({ movies }) {

    if (movies.length === 0) {

        return (
            <h2
                style={{
                    textAlign: "center",
                    marginTop: "40px"
                }}
            >
                Search your favourite movie 🎬
            </h2>
        );

    }

    return (

        <div className="movie-list">

            {movies.map((movie) => (

                <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                />

            ))}

        </div>

    );

}

export default MovieList;