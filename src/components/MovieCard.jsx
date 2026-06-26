import "./MovieCard.css";

function MovieCard({ movie, genreList }) {
  const { title, year, runtime, director, image, imdbRating, imdbVotes } =
    movie;

  const isDoctorStrange = title === "Doctor Strange";
  const highlightVotes = imdbVotes === "N/A";

  return (
    <article className="movie-card">
      <img
        className={`movie-card__image${isDoctorStrange ? " movie-card__image--highlight" : ""}`}
        src={image}
        alt={`${title} poster`}
      />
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
        <p>
          <strong>Director:</strong> {director}
        </p>
        <div className="movie-card__genres">
          <strong>Genres:</strong>
          <ul className="genre-list">{genreList}</ul>
        </div>
        <p>
          <strong>IMDB Rating:</strong> {imdbRating}
        </p>
        <p>
          <strong>IMDB Votes:</strong> {imdbVotes}
        </p>
      </div>
    </article>
  );
}

export default MovieCard;
