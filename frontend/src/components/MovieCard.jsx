import { getImageUrl } from '../services/tmdbService';

export default function MovieCard({ movie, onClick }) {
  return (
    <div
      onClick={() => onClick(movie)}
      className="flex-shrink-0 w-40 sm:w-48 cursor-pointer group transition-transform duration-300 hover:scale-110 hover:z-10"
    >
      <div className="relative rounded-lg overflow-hidden shadow-xl bg-netflix-gray/50 backdrop-blur-sm border border-white/5 group-hover:border-netflix-red/50 transition-all duration-300">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-56 sm:h-64 object-cover transition-opacity duration-300 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-sm font-semibold text-white line-clamp-2">
            {movie.title}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {movie.vote_average?.toFixed(1)} ★
          </p>
        </div>
      </div>
    </div>
  );
}
