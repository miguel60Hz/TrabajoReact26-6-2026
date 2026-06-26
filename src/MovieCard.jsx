function MovieCard({ pelicula, isFavorite, onToggle }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '10px',
      padding: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      color: '#111'
    }}>
      <h5>{pelicula.titulo}</h5>
      <p style={{ fontSize: '0.85rem', color: '#555' }}>{pelicula.año} · {pelicula.genero}</p>
      <button
        onClick={() => onToggle(pelicula.id)}
        style={{
          background: 'transparent',
          border: 'none',
          fontSize: '1.5rem',
          cursor: 'pointer'
        }}
      >
        {isFavorite ? '★' : '☆'}
      </button>
    </div>
  );
}

export default MovieCard;
