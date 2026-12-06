import { useRef } from 'react';
import { IMAGE_URL } from '../services/tmdb';

export default function MovieCarousel({ title, movies, selectedMovie, onSelect }) {
  const rowRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const hasDragged = useRef(false);

  const handleMouseDown = (e) => {
    isDown.current = true;
    hasDragged.current = false;
    startX.current = e.pageX - rowRef.current.offsetLeft;
    scrollLeft.current = rowRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - rowRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Walk is the distance moved
    if (Math.abs(walk) > 5) {
      hasDragged.current = true;
    }
    rowRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDown.current = false;
  };

  const handleCardClick = (movie) => {
    if (hasDragged.current) return; // If the user has dragged, don't select the movie
    onSelect(movie);
  };

  return (
    <section className="carousel-section">
      <h2 className="carousel-title">{title}</h2>
      <div
        className="carousel-row"
        ref={rowRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {movies.map((movie) => {
          const isSelected = selectedMovie?.id === movie.id;
          return (
            <button
              key={movie.id}
              className={`poster-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleCardClick(movie)}
            >
              <img
                src={`${IMAGE_URL}${movie.poster_path}`}
                alt={movie.title || movie.name}
                loading="lazy"
                draggable={false}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}