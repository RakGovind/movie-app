import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import {
  fetchTrending,
  fetchPopular,
  fetchTopRated,
  fetchUpcoming,
  fetchNowPlaying,
  fetchMovieDetails
} from '../services/tmdbService';

export default function Home() {
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleMovieClick = async (movie) => {
    const details = await fetchMovieDetails(movie.id);
    setSelectedMovie(details || movie);
  };

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const apiKey = import.meta.env.VITE_MOVIE_API_KEY || '867b986a';
        if (!apiKey) {
          setError('Movie API key not configured. Add VITE_MOVIE_API_KEY to .env');
          setLoading(false);
          return;
        }

        const [trendingData, popularData, topRatedData, upcomingData, nowPlayingData] =
          await Promise.all([
            fetchTrending(),
            fetchPopular(),
            fetchTopRated(),
            fetchUpcoming(),
            fetchNowPlaying()
          ]);

        setTrending(trendingData);
        setPopular(popularData);
        setTopRated(topRatedData);
        setUpcoming(upcomingData);
        setNowPlaying(nowPlayingData);

        const featured =
          trendingData[0] || popularData[0] || topRatedData[0] || {};
        setFeaturedMovie(featured);
      } catch (err) {
        console.error(err);
        setError('Failed to load movies. Check your OMDB API key.');
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Navbar user={user} />

      {loading ? (
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
        </div>
      ) : error ? (
        <div className="pt-32 px-6">
          <div className="max-w-md mx-auto p-6 bg-red-500/10 border border-red-500/30 rounded-xl text-center">
            <p className="text-red-400">{error}</p>
            <p className="text-sm text-gray-500 mt-2">
              Create a free API key at{' '}
              <a
                href="https://www.omdbapi.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-netflix-red hover:underline"
              >
                OMDB
              </a>
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="pt-16">
            <Banner movie={featuredMovie} />
          </div>

          <div className="relative -mt-24 z-10 pb-24">
            <MovieRow title="Trending" movies={trending} onMovieClick={handleMovieClick} />
            <MovieRow title="Popular" movies={popular} onMovieClick={handleMovieClick} />
            <MovieRow title="Top Rated" movies={topRated} onMovieClick={handleMovieClick} />
            <MovieRow title="Now Playing" movies={nowPlaying} onMovieClick={handleMovieClick} />
            <MovieRow title="Upcoming" movies={upcoming} onMovieClick={handleMovieClick} />
          </div>

          {selectedMovie && (
            <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
          )}
        </>
      )}
    </div>
  );
}
