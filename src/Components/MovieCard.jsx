import "./MovieCard.css";

function MovieCard({ movie }) {
  const { title, year, runtime, image, genres, imdbRating, imdbVotes } = movie;

  return (
    <article className="movie-card">
      <img className="movie-card__image" src={image} alt={title} />
      <div className="movie-card__details">
        <p>
          <strong>Title:</strong> {title}
        </p>
        <p>
          <strong>Year:</strong> {year}
        </p>
        <p>
          <strong>Runtime:</strong> {runtime}
        </p>
        <p className="movie-card__genres">
          <strong>Genres:</strong>{" "}
          {genres.map((genre) => (
            <span key={genre} className="movie-card__genre-tag">
              {genre}
            </span>
          ))}
        </p>
        <p>
          <strong>IMDB Ratings:</strong> {imdbRating}
        </p>
        <p>
          <strong>IMDB Votes:</strong> {imdbVotes}
        </p>
      </div>
    </article>
  );
}

export default MovieCard;
