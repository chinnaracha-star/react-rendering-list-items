import "./App.css";
import MovieCard from "./components/MovieCard";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1>Movie List Section</h1>
        <ul className="movie-list">
          {movies.map((movie) => (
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
