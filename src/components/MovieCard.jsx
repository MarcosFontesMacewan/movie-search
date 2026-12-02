/* ======================================================
    Lab 8 - MovieCard.jsx starter
====================================================== */

export default function MovieCard({ movie, addToWatchlist }) {
    const posterAvailable = movie.Poster && movie.Poster !== "N/A";

    return (
        <article className="card">
            {posterAvailable ? (
                <img src={movie.Poster} alt={movie.Title} />
            ) : (
                <div className="noPoster">No Poster</div>
            )}

            <div className="cardContent">
                <h3>{movie.Title}</h3>
                <p>{movie.Year} – {movie.Type}</p>
                <button onClick={() => addToWatchlist(movie)}>Add to Watchlist</button>
            </div>
        </article>
    );
} 