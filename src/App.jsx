import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Search from './pages/Search';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Favorites from './pages/Favorites';
import Detail from './pages/Detail'; 
import './App.css';

const HERO_IMAGE_URL = 'https://image.tmdb.org/t/p/original';

function App() {
  const [backdrop, setBackdrop] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('tv-catalog-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tv-catalog-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === item.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== item.id);
      }
      return [item, ...prev];
    });
  };

  const isFavorite = (id) => favorites.some((fav) => fav.id === id);

  return (
    <BrowserRouter>
      <div
        className="dashboard"
        style={{
          backgroundImage: backdrop ? `url(${HERO_IMAGE_URL}${backdrop})` : 'none',
        }}
      >
        <div className="dashboard-overlay" />

        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  setBackdrop={setBackdrop}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              }
            />
            <Route
              path="/search"
              element={
                <Search
                  setBackdrop={setBackdrop}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              }
            />
            <Route
              path="/movies"
              element={
                <Movies
                  setBackdrop={setBackdrop}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              }
            />
            <Route
              path="/series"
              element={
                <Series
                  setBackdrop={setBackdrop}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <Favorites
                  setBackdrop={setBackdrop}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              }
            />
            <Route
              path="/detail/:type/:id"
              element={
                <Detail
                  setBackdrop={setBackdrop}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;