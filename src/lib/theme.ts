import { useEffect, useState } from "react";

// The site follows the system theme until the visitor picks one with the
// toggle. The choice is remembered in localStorage when available.

const KEY = "theme";
type Theme = "light" | "dark";

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

/** Runs before React renders so the page never flashes the wrong theme. */
export function applyStoredTheme() {
  const t = stored();
  if (t) document.documentElement.dataset.theme = t;
}

const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function current(): Theme {
  return stored() ?? (media().matches ? "dark" : "light");
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    const m = media();
    const onChange = () => {
      if (!stored()) setTheme(m.matches ? "dark" : "light");
    };
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Private mode or blocked storage: the choice lasts for this visit only.
    }
    setTheme(next);
  };

  return { theme, toggle };
}
