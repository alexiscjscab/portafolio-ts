"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Theme = "cyber" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const listeners = new Set<() => void>();
let currentTheme: Theme = "cyber";
let themeInitialized = false;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return currentTheme;
}

function getServerSnapshot(): Theme {
  return "cyber";
}

function notifyThemeChange() {
  listeners.forEach((listener) => listener());
}

function initializeTheme() {
  if (themeInitialized) return;

  let storedTheme: string | null = null;
  try {
    storedTheme = window.localStorage.getItem("portfolio-theme");
  } catch {
    storedTheme = null;
  }

  currentTheme = storedTheme === "light" || storedTheme === "cyber" ? storedTheme : "cyber";
  document.documentElement.dataset.theme = currentTheme;
  themeInitialized = true;
  notifyThemeChange();
}

function setTheme(nextTheme: Theme) {
  currentTheme = nextTheme;
  document.documentElement.dataset.theme = nextTheme;

  try {
    window.localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // The current theme still changes when browser storage is unavailable.
  }

  notifyThemeChange();
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    initializeTheme();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(currentTheme === "cyber" ? "light" : "cyber");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme debe utilizarse dentro de ThemeProvider.");
  }

  return context;
}
