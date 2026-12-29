"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { pickTimeTheme, type TimeTheme } from "@/lib/time-theme";

export type ColorMode = "light" | "dark";

const STORAGE_KEY = "dosliu:color-mode";

interface ThemeContextValue {
  timeTheme: TimeTheme;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  timeTheme: "night",
  colorMode: "light",
  setColorMode: () => {},
  toggleColorMode: () => {},
});

export function useTimeTheme(): TimeTheme {
  return useContext(ThemeContext).timeTheme;
}

export function useColorMode() {
  const { colorMode, setColorMode, toggleColorMode } = useContext(ThemeContext);
  return { colorMode, setColorMode, toggleColorMode };
}

function applyColorModeToDom(mode: ColorMode) {
  const root = document.documentElement;
  root.dataset.colorMode = mode;
  root.classList.toggle("dark", mode === "dark");
}

export function TimeThemeProvider({ children }: { children: React.ReactNode }) {
  const [timeTheme, setTimeTheme] = useState<TimeTheme>("night");
  const [colorMode, setColorModeState] = useState<ColorMode>("light");

  useEffect(() => {
    // Sync time-of-day accent token
    const applyTime = () => {
      const t = pickTimeTheme();
      setTimeTheme(t);
      document.documentElement.dataset.theme = t;
    };
    applyTime();
    const id = setInterval(applyTime, 30 * 60 * 1000);

    // Always default to clean light mode since the top theme toggle was removed
    setColorModeState("light");
    applyColorModeToDom("light");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }

    return () => clearInterval(id);
  }, []);

  const setColorMode = useCallback((mode: ColorMode) => {
    setColorModeState(mode);
    applyColorModeToDom(mode);
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorModeState((prev) => {
      const next: ColorMode = prev === "dark" ? "light" : "dark";
      applyColorModeToDom(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore storage errors */
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider
      value={{ timeTheme, colorMode, setColorMode, toggleColorMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
