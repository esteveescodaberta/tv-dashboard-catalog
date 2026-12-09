import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Favorites from './pages/Favorites';
import './App.css';


const HERO_IMAGE_URL = "https://image.tmdb.org/t/p/original";

function App() {
  const [backdrop, setBackdrop] = useState(null);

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
            <Route path="/" element={<Home setBackdrop={setBackdrop} />} />
            <Route path="/movies" element={<Movies setBackdrop={setBackdrop} />} />
            <Route path="/series" element={<Series setBackdrop={setBackdrop} />} />
            <Route path="/favorites" element={<Favorites setBackdrop={setBackdrop} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;