import { useState, useEffect } from 'react';
import { getMoviesByGenre } from '../services/tmdb';
import Hero from '../components/Hero';
import GenreFilter from '../components/GenreFilter';
import MovieCarousel from '../components/MovieCarousel';

const MOVIE_GENRES = [
  { id: null, name: 'All' },
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 878, name: 'Sci-Fi' },
  { id: 27, name: 'Horror' },
  { id: 16, name: 'Animation' },
];

export default function Movies({ setBackdrop, toggleFavorite, isFavorite }) {
  const [movies, setMovies] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const loadMovies = async () => {
      setPage(1);
      const results = await getMoviesByGenre(selectedGenre, 1);
      if (results.length > 0) {
        setMovies(results);
        setHeroMovie(results[0]);
        setBackdrop(results[0].backdrop_path);
      }
    };

    loadMovies();
  }, [selectedGenre, setBackdrop]);

  const handleLoadMore = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    const nextPage = page + 1;
    const moreResults = await getMoviesByGenre(selectedGenre, nextPage);

    setMovies((prev) => {
      const existingIds = new Set(prev.map((m) => m.id));
      const uniqueNew = moreResults.filter((m) => !existingIds.has(m.id));
      return [...prev, ...uniqueNew];
    });
    setPage(nextPage);
    setIsLoadingMore(false);
  };
  
  const handleSelectMovie = (movie) => {
    setHeroMovie(movie);
    setBackdrop(movie.backdrop_path);
  };

  const carouselTitle = selectedGenre
    ? MOVIE_GENRES.find((genre) => genre.id === selectedGenre)?.name
    : 'Movies';

  return (
    <>
      <GenreFilter
        genres={MOVIE_GENRES}
        selectedGenre={selectedGenre}
        onSelectGenre={setSelectedGenre}
      />
      <Hero movie={heroMovie}
      isFavorite={isFavorite}
      onToggleFavorite={toggleFavorite} 
      />
      <MovieCarousel
        title={carouselTitle}
        movies={movies}
        selectedMovie={heroMovie}
        onSelect={handleSelectMovie}
        onLoadMore={handleLoadMore}
        isLoadingMore={isLoadingMore}
      />
    </>
  );
}