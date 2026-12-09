import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import Hero from '../components/Hero';
import MovieCarousel from '../components/MovieCarousel';

export default function Favorites({
  setBackdrop,
  favorites,
  toggleFavorite,
  isFavorite,
}) {
  const [selectedItem, setSelectedItem] = useState(favorites[0] || null);

  useEffect(() => {
    if (favorites.length === 0) {
      setSelectedItem(null);
      setBackdrop(null);
      return;
    }

    const stillExists = favorites.some((fav) => fav.id === selectedItem?.id);
    const current = stillExists ? selectedItem : favorites[0];
    setSelectedItem(current);
    setBackdrop(current.backdrop_path);
  }, [favorites, selectedItem, setBackdrop]);

  const handleSelect = (item) => {
    setSelectedItem(item);
    setBackdrop(item.backdrop_path);
  };

  if (favorites.length === 0) {
    return (
      <div className="empty-favorites">
        <Heart size={48} strokeWidth={1.5} />
        <h2>No favorites yet</h2>
        <p>Click the heart icon on any movie or series to save it here.</p>
      </div>
    );
  }

  return (
    <>
      <Hero
        movie={selectedItem}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
      <MovieCarousel
        title="My Favorites"
        movies={favorites}
        selectedMovie={selectedItem}
        onSelect={handleSelect}
      />
    </>
  );
}