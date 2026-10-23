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

/** The theme actually on screen: an explicit data-theme (set by the toggle or by a host page) wins over the system setting. */
function current(): Theme {
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  return media().matches ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);

  useEffect(() => {
    const m = media();
    const sync = () => setTheme(current());
    m.addEventListener("change", sync);
    // Something else may set data-theme too (another toggle, or a page embedding this one).
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    sync();
    return () => {
      m.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  const toggle = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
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
