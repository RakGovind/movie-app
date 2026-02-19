import MovieCard from './MovieCard';

export default function MovieRow({ title, movies, onMovieClick }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="mb-12">
      <h2 className="text-xl font-bold mb-4 px-6 text-white">{title}</h2>
      <div className="movie-row flex gap-4 px-6 overflow-x-auto pb-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </section>
  );
}
