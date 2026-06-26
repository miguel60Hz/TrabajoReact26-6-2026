export const movieReducer = (state, action) => {
  switch (action.type) {
    case 'SET_MOVIES':
      return { ...state, movies: action.payload, loading: false };
    case 'SET_LOADING':
      return { ...state, loading: true };
    case 'TOGGLE_FAVORITE':
      const favs = state.favorites.includes(action.payload)
        ? state.favorites.filter(id => id !== action.payload)
        : [...state.favorites, action.payload];
      return { ...state, favorites: favs };
    default:
      return state;
  }
};
