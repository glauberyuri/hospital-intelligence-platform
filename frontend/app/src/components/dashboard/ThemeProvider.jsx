import { createContext, useContext, useEffect, useState, useCallback } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "hc-theme-mode";


function isDayHour(date = new Date()) {
  const h = date.getHours();
  return h >= 6 && h < 18;
}

function applyDom(isDark) {
  const root = document.documentElement;
  if (isDark) root.classList.add("dark");
  else root.classList.remove("dark");
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("auto");
  const [isDark, setIsDark] = useState(false);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "auto") {
        setMode(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  // resolve mode -> isDark and reapply on time change (every minute) when auto
  useEffect(() => {
    const resolve = () => {
      const dark = mode === "auto" ? !isDayHour() : mode === "dark";
      setIsDark(dark);
      applyDom(dark);
    };
    resolve();
    if (mode !== "auto") return;
    const t = setInterval(resolve, 60_000);
    return () => clearInterval(t);
  }, [mode]);

  const setModeAndPersist = useCallback((next) => {
    setMode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggle = useCallback(() => {
    // ciclo: auto -> light -> dark -> auto
    setModeAndPersist(mode === "auto" ? "light" : mode === "light" ? "dark" : "auto");
  }, [mode, setModeAndPersist]);

  return (
    <ThemeContext.Provider value={{ mode, isDark, setMode: setModeAndPersist, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme deve ser usado dentro de ThemeProvider");
  return ctx;
}
