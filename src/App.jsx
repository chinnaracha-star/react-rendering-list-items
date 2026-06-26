import "./App.css";
import movies from "./data/movies.jsx";

// MovieCard component for rendering individual movie cards
function MovieCard({ title, year, runtime, director, image, genres, imdbRating, imdbVotes }) {
  return (
    <div className="movie-card">
      <img src={image} alt={title} className="movie-poster" />
      <h2 className="movie-title">{title}</h2>
      <p className="movie-detail"><strong>Year:</strong> {year}</p>
      <p className="movie-detail"><strong>Runtime:</strong> {runtime}</p>
      <p className="movie-detail"><strong>Director:</strong> {director}</p>
      <div className="movie-genres">
        {genres.map((genre) => (
          <span key={genre} className="genre-tag">
            {genre}
          </span>
        ))}
      </div>
      <p className="movie-detail"><strong>IMDb Rating:</strong> {imdbRating}</p>
      <p className="movie-detail"><strong>IMDb Votes:</strong> {imdbVotes}</p>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {movies.map((movie) => (
          <MovieCard key={movie.title} {...movie} />
        ))}
      </section>
    </div>
  );
}

export default App;
