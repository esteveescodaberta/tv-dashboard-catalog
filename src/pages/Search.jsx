import { useState, useEffect } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { searchMulti } from '../services/tmdb';
import Hero from '../components/Hero';
import MovieCarousel from '../components/MovieCarousel';

export default function Search({ setBackdrop, toggleFavorite, isFavorite }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [heroItem, setHeroItem] = useState(null);
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();

    if (!trimmed) {
      setResults([]);
      setHeroItem(null);
      setPage(1);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setPage(1);
      const data = await searchMulti(trimmed, 1);
      setResults(data);
      if (data.length > 0) {
        setHeroItem(data[0]);
        if (data[0].backdrop_path) {
          setBackdrop(data[0].backdrop_path);
        }
      } else {
        setHeroItem(null);
      }
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [query, setBackdrop]);

  const handleLoadMore = async () => {
    if (isLoadingMore || !query.trim()) return;
    setIsLoadingMore(true);

    const nextPage = page + 1;
    const moreResults = await searchMulti(query.trim(), nextPage);

    setResults((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const uniqueNew = moreResults.filter((item) => !existingIds.has(item.id));
      return [...prev, ...uniqueNew];
    });
    setPage(nextPage);
    setIsLoadingMore(false);
  };

  const handleSelectItem = (item) => {
    setHeroItem(item);
    if (item.backdrop_path) {
      setBackdrop(item.backdrop_path);
    }
  };

  return (
    <>
      <div className="search-header">
        <div className="search-box">
          <SearchIcon size={20} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search movies and TV shows..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {!query.trim() ? (
        <div className="empty-favorites">
          <h2>Explore the catalog</h2>
          <p>Type a movie or series title above to start searching.</p>
        </div>
      ) : results.length === 0 ? (
        <div className="empty-favorites">
          <h2>No results found</h2>
          <p>Try searching with a different title.</p>
        </div>
      ) : (
        <>
          <Hero
            movie={heroItem}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />
          <MovieCarousel
            title={`Results for "${query.trim()}"`}
            movies={results}
            selectedMovie={heroItem}
            onSelect={handleSelectItem}
            onLoadMore={handleLoadMore}
            isLoadingMore={isLoadingMore}
          />
        </>
      )}
    </>
  );
}