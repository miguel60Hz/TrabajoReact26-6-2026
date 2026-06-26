import { useState, useRef, useEffect, useCallback } from 'react';
import MovieCard from './MovieCard';

function MovieSearch({ onSearch, movies, loading, favorites, onToggleFavorite }) {
  const [termino, setTermino] = useState('');
  const inputRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleSearch = useCallback((value) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      onSearch(value);
    }, 300);
  }, [onSearch]);

  const onChange = (e) => {
    const val = e.target.value;
    setTermino(val);
    handleSearch(val);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={termino}
        onChange={onChange}
        placeholder="Buscar película..."
        style={{ padding: '8px', width: '100%', maxWidth: '400px', marginBottom: '16px' }}
      />
      {loading && <p>Cargando...</p>}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '12px'
      }}>
        {movies.map(pelicula => (
          <MovieCard
            key={pelicula.id}
            pelicula={pelicula}
            isFavorite={favorites.includes(pelicula.id)}
            onToggle={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieSearch;
