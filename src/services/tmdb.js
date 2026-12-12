const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';
export const HERO_IMAGE_URL = 'https://image.tmdb.org/t/p/original';

export const searchMulti = async (query, page = 1) => {
  if (!query.trim()) return [];
  const url = `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(
    query
  )}&page=${page}`;
  const res = await fetch(url);
  const data = await res.json();
  return (data.results || []).filter(
    (item) =>
      (item.media_type === 'movie' || item.media_type === 'tv') &&
      item.poster_path
  );
};

export async function getPopularMovies() {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US`
  );
  const data = await response.json();
  return data.results || [];
}

export async function getMoviesByGenre(genreId, page = 1) {
  const url = genreId
    ? `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
    : `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results || [];
}

export async function getTvByGenre(genreId, page = 1) {
  const url = genreId
    ? `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
    : `${BASE_URL}/tv/popular?api_key=${API_KEY}&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results || [];
}

export const getDetails = async (type, id) => {
  const res = await fetch(`${BASE_URL}/${type}/${id}?api_key=${API_KEY}`);
  return await res.json();
};

export const getWatchProviders = async (type, id) => {
  const res = await fetch(`${BASE_URL}/${type}/${id}/watch/providers?api_key=${API_KEY}`);
  const data = await res.json();
  const esProviders = data.results?.ES;
  // prioritize flatrate, then rent, then buy
  return esProviders?.flatrate || esProviders?.rent || esProviders?.buy || [];
};