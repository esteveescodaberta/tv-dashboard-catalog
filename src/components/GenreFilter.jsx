export default function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
  return (
    <div className="genre-filter">
      {genres.map((genre) => {
        const isActive = selectedGenre === genre.id;
        return (
          <button
            key={genre.name}
            className={`genre-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectGenre(genre.id)}
          >
            {genre.name}
          </button>
        );
      })}
    </div>
  );
}