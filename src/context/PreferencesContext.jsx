import { createContext, useContext, useEffect, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const PreferencesContext = createContext(undefined);

export function PreferencesProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("weatherApp:unit", "C");
  const [theme, setTheme] = useLocalStorage("weatherApp:theme", "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleUnit = () => setUnit((prev) => (prev === "C" ? "F" : "C"));
  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const value = useMemo(
    () => ({ unit, setUnit, toggleUnit, theme, setTheme, toggleTheme }),
    [unit, theme]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within a PreferencesProvider");
  }
  return ctx;
}

export function toDisplayTemp(celsius, unit) {
  if (celsius === undefined || celsius === null) return null;
  return unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
}



