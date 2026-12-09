import { useNavigate } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';

export default function Hero({ movie, isFavorite, onToggleFavorite }) {

  const navigate = useNavigate();
  if (!movie) return null;

  const liked = isFavorite ? isFavorite(movie.id) : false;
  const mediaType = movie.title ? 'movie' : 'tv';

  return (
    <section className="hero">
      <div className="hero-header">
        <h1 className="hero-title">{movie.title || movie.name}</h1>

        {onToggleFavorite && (
          <button
            className={`fav-btn ${liked ? 'liked' : ''}`}
            onClick={() => onToggleFavorite(movie)}
            aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={28}
              fill={liked ? '#f5f2d0' : 'none'}
              color={liked ? '#f5f2d0' : 'currentColor'}
            />
          </button>
        )}
      </div>

      <div className="hero-rating">
        <Star size={22} fill="#facc15" color="#facc15" />
        <span>
          {movie.vote_average > 0 ? movie.vote_average.toFixed(1) : 'Released soon'}
        </span>
      </div>

      <p className="hero-overview">{movie.overview}</p>

      <button 
        className="more-info-btn" onClick={() => navigate(`/detail/${mediaType}/${movie.id}`)}
      >
        More Info
      </button>
    </section>
  );
}