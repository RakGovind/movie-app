import axios from 'axios';

const BASE_URL = import.meta.env.VITE_MOVIE_BASE_URL || 'http://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_MOVIE_API_KEY || '867b986a';

/**
 * OMDB returns full URLs for Poster. Return as-is if already a URL.
 */
export const getImageUrl = (path, _size = 'w500') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  if (path.startsWith('http')) return path;
  return path;
};

export const getBackdropUrl = (path, _size = 'original') => {
  if (!path) return 'https://via.placeholder.com/1920x1080?text=No+Image';
  if (path.startsWith('http')) return path;
  return path;
};

/**
 * Map OMDB search result to UI format.
 * OMDB: Title, Year, imdbID, Type, Poster
 */
const mapSearchResult = (item) => ({
  id: item.imdbID,
  title: item.Title,
  poster_path: item.Poster,
  backdrop_path: item.Poster,
  release_date: item.Year,
  vote_average: null,
  overview: null
});

/**
 * Map OMDB movie details to UI format.
 */
const mapMovieDetails = (data) => ({
  id: data.imdbID,
  title: data.Title,
  poster_path: data.Poster,
  backdrop_path: data.Poster,
  release_date: data.Released || data.Year,
  vote_average: data.imdbRating ? parseFloat(data.imdbRating) : null,
  overview: data.Plot || null
});

export const fetchMovies = async (searchTerm) => {
  const response = await axios.get(`${BASE_URL}`, {
    params: { apikey: API_KEY, s: searchTerm }
  });
  const results = response.data.Search || [];
  return results.map(mapSearchResult);
};

export const fetchMovieDetails = async (imdbID) => {
  const response = await axios.get(`${BASE_URL}`, {
    params: { apikey: API_KEY, i: imdbID }
  });
  const data = response.data;
  if (data.Response === 'False') return null;
  return mapMovieDetails(data);
};

// Row fetchers - use different search terms to simulate categories
export const fetchTrending = () => fetchMovies('action');
export const fetchPopular = () => fetchMovies('movie');
export const fetchTopRated = () => fetchMovies('drama');
export const fetchUpcoming = () => fetchMovies('2025');
export const fetchNowPlaying = () => fetchMovies('2024');
