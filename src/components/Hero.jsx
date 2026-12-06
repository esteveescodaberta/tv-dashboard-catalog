import { Star } from 'lucide-react';

export default function Hero({ movie }) {
  if (!movie) return null;

  return (
    <section className="hero">
      <h1 className="hero-title">{movie.title || movie.name}</h1>

      <div className="hero-rating">
        <Star size={22} fill="#facc15" color="#facc15" />
        <span>{movie.vote_average?.toFixed(1)}</span>
      </div>

      <p className="hero-overview">{movie.overview}</p>

      <button className="more-info-btn">More Info</button>
    </section>
  );
}