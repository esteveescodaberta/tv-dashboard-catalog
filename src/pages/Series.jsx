import { useState, useEffect } from 'react';
import { getTvByGenre } from '../services/tmdb';
import Hero from '../components/Hero';
import GenreFilter from '../components/GenreFilter';
import MovieCarousel from '../components/MovieCarousel';

const SERIES_GENRES = [
  { id: null, name: 'All' },
  { id: 10759, name: 'Action & Adventure' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 10765, name: 'Sci-Fi & Fantasy' },
  { id: 80, name: 'Crime' },
  { id: 16, name: 'Animation' },
];

export default function Series({ setBackdrop, toggleFavorite, isFavorite }) {
  const [series, setSeries] = useState([]);
  const [heroSeries, setHeroSeries] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const loadSeries = async () => {
      setPage(1);
      const results = await getTvByGenre(selectedGenre, 1);
      if (results.length > 0) {
        setSeries(results);
        setHeroSeries(results[0]);
        setBackdrop(results[0].backdrop_path);
      }
    };

    loadSeries();
  }, [selectedGenre, setBackdrop]);

  const handleLoadMore = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    const nextPage = page + 1;
    const moreResults = await getTvByGenre(selectedGenre, nextPage);

    setSeries((prev) => {
      const existingIds = new Set(prev.map((s) => s.id));
      const uniqueNew = moreResults.filter((s) => !existingIds.has(s.id));
      return [...prev, ...uniqueNew];
    });
    setPage(nextPage);
    setIsLoadingMore(false);
  };

  const handleSelectSeries = (item) => {
    setHeroSeries(item);
    setBackdrop(item.backdrop_path);
  };

  const carouselTitle = selectedGenre
    ? SERIES_GENRES.find((genre) => genre.id === selectedGenre)?.name
    : 'Series';
    
  return (
    <>
      <GenreFilter
        genres={SERIES_GENRES}
        selectedGenre={selectedGenre}
        onSelectGenre={setSelectedGenre}
      />
      <Hero 
        movie={heroSeries}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite} 
      />
      <MovieCarousel
        title={carouselTitle}
        movies={series}
        selectedMovie={heroSeries}
        onSelect={handleSelectSeries}
        onLoadMore={handleLoadMore}
        isLoadingMore={isLoadingMore}
      />
    </>
  );
}