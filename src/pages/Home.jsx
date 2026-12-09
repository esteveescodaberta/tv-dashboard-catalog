import { useState, useEffect } from 'react';
import { getPopularMovies } from '../services/tmdb';
import Hero from '../components/Hero';
import MovieCarousel from '../components/MovieCarousel';

export default function Home({ setBackdrop, toggleFavorite, isFavorite }) {
  const [movies, setMovies] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);

  useEffect(() => {
    const loadMovies = async () => {
      const results = await getPopularMovies();
      if (results.length > 0) {
        setMovies(results);
        setHeroMovie(results[0]);
        setBackdrop(results[0].backdrop_path); // Put the firt movie as the initial backdrop
      }
    };

    loadMovies();
  }, [setBackdrop]);

  const handleSelectMovie = (movie) => {
    setHeroMovie(movie);
    setBackdrop(movie.backdrop_path); // Change the backdrop when a new movie is selected
  };

  return (
    <>
      <Hero 
        movie={heroMovie}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite} 
      />
      <MovieCarousel
        title="Recommended for You"
        movies={movies}
        selectedMovie={heroMovie}
        onSelect={handleSelectMovie}
      />
    </>
  );
}