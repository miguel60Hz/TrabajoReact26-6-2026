import { useReducer, useEffect, useCallback, useMemo, useState } from 'react';
import { ThemeProvider, useTheme } from './ThemeContext';
import { movieReducer } from './movieReducer';
import MovieSearch from './MovieSearch';

const peliculasFake = [
  { id: 1, titulo: 'El Padrino', año: 1972, genero: 'Drama' },
  { id: 2, titulo: 'El Señor de los Anillos', año: 2001, genero: 'Fantasía' },
  { id: 3, titulo: 'Pulp Fiction', año: 1994, genero: 'Crimen' },
  { id: 4, titulo: 'Forrest Gump', año: 1994, genero: 'Comedia' },
  { id: 5, titulo: 'Inception', año: 2010, genero: 'Ciencia Ficción' },
  { id: 6, titulo: 'The Matrix', año: 1999, genero: 'Acción' },
];

function AppContent() {
  const { tema, toggleTema } = useTheme();
  const [state, dispatch] = useReducer(movieReducer, {
    movies: [],
    favorites: [],
    loading: false
  });

  const [soloFavoritos, setSoloFavoritos] = useState(false);

  useEffect(() => {
    const guardados = localStorage.getItem('favoritos');
    if (guardados) {
      const favs = JSON.parse(guardados);
      favs.forEach(id => dispatch({ type: 'TOGGLE_FAVORITE', payload: id }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(state.favorites));
  }, [state.favorites]);

  const buscarPeliculas = useCallback((termino) => {
    dispatch({ type: 'SET_LOADING' });
    setTimeout(() => {
      const resultados = peliculasFake.filter(p =>
        p.titulo.toLowerCase().includes(termino.toLowerCase())
      );
      dispatch({ type: 'SET_MOVIES', payload: resultados });
    }, 500);
  }, []);

  const totalFavoritos = useMemo(() => state.favorites.length, [state.favorites]);

  const toggleFavorito = useCallback((id) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: id });
  }, []);

  const peliculasAMostrar = useMemo(() => {
    if (soloFavoritos) {
      return state.movies.filter(m => state.favorites.includes(m.id));
    }
    return state.movies;
  }, [state.movies, state.favorites, soloFavoritos]);

  return (
    <div style={{
      background: tema === 'oscuro' ? '#222' : '#fff',
      color: tema === 'oscuro' ? '#eee' : '#111',
      minHeight: '100vh',
      padding: '20px'
    }}>
      <button onClick={toggleTema}>Cambiar tema</button>
      <h1>🍿 Buscador de Películas</h1>
      <p>Favoritos: {totalFavoritos}</p>
      <label>
        <input
          type="checkbox"
          checked={soloFavoritos}
          onChange={() => setSoloFavoritos(prev => !prev)}
        />{' '}
        Mostrar solo favoritos
      </label>
      <MovieSearch
        onSearch={buscarPeliculas}
        movies={peliculasAMostrar}
        loading={state.loading}
        favorites={state.favorites}
        onToggleFavorite={toggleFavorito}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
