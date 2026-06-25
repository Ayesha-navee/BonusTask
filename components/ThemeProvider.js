"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  THEME_STORAGE_KEY,
} from "@/lib/theme";

const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => { },
  isLightsOn: false,
});

/**
 * Provides darkroom / lights-on theme state with localStorage persistence.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getStoredTheme();
    applyTheme(initial);

    const frame = requestAnimationFrame(() => {
      setTheme(initial);
      setMounted(true);
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (!stored) {
        const next = getSystemTheme();
        setTheme(next);
        applyTheme(next);
      }
    };
    media.addEventListener("change", handleChange);

    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", handleChange);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_STORAGE_KEY, next);
      applyTheme(next);
      return next;
    });
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-darkroom-bg" aria-hidden="true" />
    );
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isLightsOn: theme === "light",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

/** @returns {{ theme: string, toggleTheme: () => void, isLightsOn: boolean }} */
export function useTheme() {
  return useContext(ThemeContext);
}
