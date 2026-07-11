function MovieCard({ movie }) {

    return (

        <div className="movie-card">

            <img
                src={
                    movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://via.placeholder.com/220x320?text=No+Image"
                }
                alt={movie.Title}
            />

            <h2>{movie.Title}</h2>

            <p><strong>Year:</strong> {movie.Year}</p>

            <p><strong>Type:</strong> {movie.Type}</p>
        </div>

    );

}

export default MovieCard;