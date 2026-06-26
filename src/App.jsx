import "./App.css";
import MovieCard from "./components/MovieCard";
import movies from "./data/movies";
import teams from "./data/teams";

function Chin() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1 className="movie-list-section__title">Movie List Section</h1>
        <div className="movie-list">
          {movies.map((movie) => (
            <MovieCard
              key={movie.title}
              movie={movie}
              genreList={movie.genres.map((genre) => (
                <li key={genre} className="genre-tag">
                  {genre}
                </li>
              ))}
            />
          ))}
        </div>
      </section>

      <section className="team-list-section" hidden>
        <h2>Team List Section</h2>
        {teams.map((team) => (
          <article key={team.id}>
            <h3>
              {team.name} Team ({team.id})
            </h3>
            {team.children.map((child) => (
              <p key={child.id}>
                {child.name} Team ({child.id})
              </p>
            ))}
          </article>
        ))}
      </section>
    </div>
  );
}

export default Chin;
