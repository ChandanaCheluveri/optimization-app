import {
  createContext,
  useState,
  useCallback,
  useMemo,
} from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // ✅ optimized function
  const toggleTheme = useCallback(() => {
    setTheme((prev) =>
      prev === "light" ? "dark" : "light"
    );
  }, []);

  // ✅ optimized context value
  const value = useMemo(() => {
    return { theme, toggleTheme };
  }, [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;