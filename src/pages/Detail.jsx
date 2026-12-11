import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Heart } from 'lucide-react';
import {
  getDetails,
  getWatchProviders,
  getMoviesByGenre,
  getTvByGenre,
} from '../services/tmdb';
import MovieCarousel from '../components/MovieCarousel';

const LOGO_URL = 'https://image.tmdb.org/t/p/original';

export default function Detail({ setBackdrop, toggleFavorite, isFavorite }) {
  const { type, id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [providers, setProviders] = useState([]);
  const [similars, setSimilars] = useState([]);
  const [primaryGenreId, setPrimaryGenreId] = useState(null);
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const loadDetail = async () => {
      setPage(1);
      const [detailsData, providersData] = await Promise.all([
        getDetails(type, id),
        getWatchProviders(type, id),
      ]);

      setItem(detailsData);
      setProviders(providersData);
      setBackdrop(detailsData.backdrop_path);

      const genreId = detailsData.genres?.[0]?.id || null;
      setPrimaryGenreId(genreId);
      const similarResults =
        type === 'movie'
          ? await getMoviesByGenre(primaryGenreId)
          : await getTvByGenre(primaryGenreId);

      setSimilars(similarResults.filter((sim) => sim.id !== Number(id)));
    };

    loadDetail();
  }, [type, id, setBackdrop]);

  const handleLoadMore = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    const nextPage = page + 1;
    const moreResults =
      type === 'movie'
        ? await getMoviesByGenre(primaryGenreId, nextPage)
        : await getTvByGenre(primaryGenreId, nextPage);

    setSimilars((prev) => {
      const existingIds = new Set(prev.map((m) => m.id));
      const uniqueNew = moreResults.filter(
        (m) => m.id !== Number(id) && !existingIds.has(m.id)
      );
      return [...prev, ...uniqueNew];
    });
    setPage(nextPage);
    setIsLoadingMore(false);
  };

  const handleSelectSimilar = (similarItem) => {
    navigate(`/detail/${type}/${similarItem.id}`);
  };

  if (!item) return null;

  const liked = isFavorite ? isFavorite(item.id) : false;

  return (
    <div className="detail-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        <ChevronLeft size={36} />
      </button>

      <div className="detail-content">
        <section className="hero">
          <div className="hero-header">
            <h1 className="hero-title">{item.title || item.name}</h1>

            {toggleFavorite && (
              <button
                className={`fav-btn ${liked ? 'liked' : ''}`}
                onClick={() => toggleFavorite(item)}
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
              {item.vote_average > 0 ? item.vote_average.toFixed(1) : 'Released soon'}
            </span>
          </div>

          <p className="hero-overview">{item.overview}</p>
        </section>

        <section className="watch-providers">
          <h3>Watch it on:</h3>
          {providers.length > 0 ? (
            <div className="providers-list">
              {providers.map((provider) => (
                <img
                  key={provider.provider_id}
                  src={`${LOGO_URL}${provider.logo_path}`}
                  alt={provider.provider_name}
                  title={provider.provider_name}
                  className="provider-logo"
                />
              ))}
            </div>
          ) : (
            <p className="no-providers">Not currently available on streaming</p>
          )}
        </section>

        <MovieCarousel
          title="Similars:"
          movies={similars}
          selectedMovie={null}
          onSelect={handleSelectSimilar}
          onLoadMore={handleLoadMore}
          isLoadingMore={isLoadingMore}
        />
      </div>
    </div>
  );
}