import { useEffect, useState } from "react";

// Lightweight half of "Make it yours": remembers the visitor's seed color and
// the CSS generated for it, and re-applies that CSS on every page load. The
// color engine itself (dynamicTheme.ts) is only loaded with the color picker.

const SEED_KEY = "seed-color";
const CSS_KEY = "seed-css";
const STYLE_ID = "dynamic-theme";
const EVENT = "seed-color-change";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function inject(css: string | null) {
  document.getElementById(STYLE_ID)?.remove();
  if (!css) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = css;
  document.head.appendChild(style);
}

export function storedSeed(): string | null {
  const v = read(SEED_KEY);
  return v && /^#[0-9a-f]{6}$/i.test(v) ? v : null;
}

/** Runs before React renders so a chosen color never flashes the default first. */
export function applyStoredSeed() {
  if (storedSeed()) inject(read(CSS_KEY));
}

/** Applies a seed and its generated CSS (both null = back to the default theme) and remembers them. */
export function applySeed(seedHex: string | null, css: string | null) {
  inject(css);
  try {
    if (seedHex && css) {
      localStorage.setItem(SEED_KEY, seedHex);
      localStorage.setItem(CSS_KEY, css);
    } else {
      localStorage.removeItem(SEED_KEY);
      localStorage.removeItem(CSS_KEY);
    }
  } catch {
    // Storage unavailable: the color lasts for this visit only.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: seedHex }));
}

/** Current seed (null = default theme), kept in sync across components. */
export function useSeed() {
  const [seed, setSeed] = useState<string | null>(storedSeed);
  useEffect(() => {
    const on = (e: Event) => setSeed((e as CustomEvent<string | null>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return seed;
}
