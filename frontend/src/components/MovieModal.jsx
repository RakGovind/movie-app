import { getImageUrl } from '../services/tmdbService';

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-netflix-dark/95 backdrop-blur-xl rounded-xl overflow-hidden border border-white/10 shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-netflix-red text-white transition-colors"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="flex-shrink-0">
            <img
              src={getImageUrl(movie.poster_path, 'w500')}
              alt={movie.title}
              className="w-full md:w-72 h-auto object-cover"
            />
          </div>
          <div className="p-6 md:p-8 flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {movie.title}
            </h2>
            <div className="flex flex-wrap gap-3 mb-4 text-sm">
              <span className="px-2 py-1 bg-netflix-red/20 text-netflix-red rounded">
                {movie.release_date || 'N/A'}
              </span>
              <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded">
                ★ {movie.vote_average?.toFixed(1) || 'N/A'}
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {movie.overview || 'No overview available.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
