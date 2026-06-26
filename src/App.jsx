import "./App.css";
import MovieCard from "./components/MovieCard";
import movies from "./data/movies";

function App() {
  const selectedTitles = [
    "Assassin's Creed",
    "Luke Cage",
    "Doctor Strange",
  ];

  const selectedMovies = movies.filter((movie) =>
    selectedTitles.includes(movie.title)
  );

  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        <ul className="movie-list">
          {selectedMovies.map((movie) => (
            <li key={movie.title}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
