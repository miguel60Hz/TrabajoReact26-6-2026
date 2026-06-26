import { createContext, useState, useContext, useCallback } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('tema') || 'claro';
  });

  const toggleTema = useCallback(() => {
    setTema(prev => {
      const nuevo = prev === 'claro' ? 'oscuro' : 'claro';
      localStorage.setItem('tema', nuevo);
      return nuevo;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ tema, toggleTema }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
