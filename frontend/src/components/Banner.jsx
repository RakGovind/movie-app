import { getBackdropUrl } from '../services/tmdbService';

export default function Banner({ movie }) {
  if (!movie) return null;

  return (
    <div className="relative w-full h-[70vh] min-h-[400px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={getBackdropUrl(movie.backdrop_path)}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          {movie.title}
        </h1>
        <p className="text-base md:text-lg text-gray-300 line-clamp-3 mb-4">
          {movie.overview}
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span>{movie.release_date?.slice(0, 4)}</span>
          <span className="text-yellow-500">★ {movie.vote_average?.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}
