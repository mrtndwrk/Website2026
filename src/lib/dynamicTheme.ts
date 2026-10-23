import {
  Blend,
  DynamicScheme,
  Hct,
  MaterialDynamicColors,
  SchemeTonalSpot,
  QuantizerCelebi,
  Score,
  TonalPalette,
  argbFromHex,
  argbFromRgb,
  hexFromArgb,
} from "@material/material-color-utilities";
import { applySeed } from "./seed";

// "Make it yours": visitors pick a seed color and the site's Material color
// roles are regenerated from it with Google's Material color utilities, the
// engine behind Material You. Without a seed the hand-tuned defaults in
// app.css apply. This module is loaded only with the color picker; seed.ts
// re-applies a stored choice on page load.

export const seedPresets = [
  { name: "Blue", hex: null },
  { name: "Violet", hex: "#6750a4" },
  { name: "Teal", hex: "#006a6a" },
  { name: "Green", hex: "#386a20" },
  { name: "Amber", hex: "#8b5000" },
  { name: "Rose", hex: "#9c4057" },
] as const;

// The two extra accent families used across the site, harmonized toward the seed.
const PINK = argbFromHex("#b4436c");
const AMBER = argbFromHex("#8b5000");

const md = new MaterialDynamicColors();

function roles(seed: number, dark: boolean): Record<string, string> {
  const s: DynamicScheme = new SchemeTonalSpot(Hct.fromInt(seed), dark, 0);
  const c = (role: { getArgb(s: DynamicScheme): number }) => hexFromArgb(role.getArgb(s));
  const other = new SchemeTonalSpot(Hct.fromInt(seed), !dark, 0);
  const o = (role: { getArgb(s: DynamicScheme): number }) => hexFromArgb(role.getArgb(other));
  const darkScheme = dark ? s : other;
  const d = (role: { getArgb(s: DynamicScheme): number }) => hexFromArgb(role.getArgb(darkScheme));
  const pink = TonalPalette.fromInt(Blend.harmonize(PINK, seed));
  const amber = TonalPalette.fromInt(Blend.harmonize(AMBER, seed));
  const t = (p: TonalPalette, tone: number) => hexFromArgb(p.tone(tone));

  return {
    "--md-primary": c(md.primary()),
    "--md-on-primary": c(md.onPrimary()),
    "--md-primary-container": c(md.primaryContainer()),
    "--md-on-primary-container": c(md.onPrimaryContainer()),
    "--md-secondary-container": c(md.secondaryContainer()),
    "--md-on-secondary-container": c(md.onSecondaryContainer()),
    "--md-tertiary": c(md.tertiary()),
    "--md-tertiary-container": c(md.tertiaryContainer()),
    "--md-on-tertiary-container": c(md.onTertiaryContainer()),
    "--md-pink-container": t(pink, dark ? 30 : 90),
    "--md-on-pink-container": t(pink, dark ? 90 : 10),
    "--md-amber-container": t(amber, dark ? 30 : 90),
    "--md-on-amber-container": t(amber, dark ? 90 : 10),
    "--md-surface": c(md.surface()),
    "--md-surface-low": c(md.surfaceContainerLow()),
    "--md-surface-container": c(md.surfaceContainer()),
    "--md-surface-high": c(md.surfaceContainerHigh()),
    "--md-on-surface": c(md.onSurface()),
    "--md-on-surface-variant": c(md.onSurfaceVariant()),
    "--md-outline": c(md.outline()),
    "--md-outline-variant": c(md.outlineVariant()),
    "--md-inverse-surface": c(md.inverseSurface()),
    "--md-inverse-on-surface": c(md.inverseOnSurface()),
    "--md-inverse-primary": c(md.inversePrimary()),
    "--md-error": c(md.error()),
    "--md-error-on-inverse": o(md.error()),
    // Feature panels stay dark in both themes.
    "--md-feature": dark ? c(md.surfaceContainerHigh()) : c(md.inverseSurface()),
    "--md-on-feature": dark ? c(md.onSurface()) : c(md.inverseOnSurface()),
    "--md-feature-accent": d(md.primary()),
    "--md-on-feature-accent": d(md.onPrimary()),
    "--md-feature-error": d(md.error()),
  };
}

function block(vars: Record<string, string>) {
  return Object.entries(vars)
    .map(([k, v]) => `${k}:${v};`)
    .join("");
}

/** The CSS that overrides the default color roles, in the same three-state shape as app.css. */
export function themeCss(seedHex: string) {
  const seed = argbFromHex(seedHex);
  const light = block(roles(seed, false));
  const dark = block(roles(seed, true));
  // :root:root raises specificity one step above app.css's matching rules, so the
  // override wins wherever the <style> ends up relative to the main stylesheet.
  return (
    `:root:root{${light}}` +
    `@media (prefers-color-scheme: dark){:root:root:not([data-theme="light"]){${dark}}}` +
    `:root:root[data-theme="dark"]{${dark}}`
  );
}

/** Switches the site to a seed color, or back to the default theme with null. */
export function chooseSeed(seedHex: string | null) {
  applySeed(seedHex, seedHex ? themeCss(seedHex) : null);
}

/**
 * Picks the most suitable source color from an image, like Material You does
 * from a wallpaper. Only fully opaque, reasonably bright and colorful pixels
 * count, so a transparent background or dark clothing can't pull the result
 * toward black.
 */
export async function seedFromImage(src: string): Promise<string> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = Math.round((img.naturalHeight / img.naturalWidth) * size);
  const ctx = canvas.getContext("2d");
  if (!ctx) return "#0b57d0";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const pixels: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, bl] = [data[i], data[i + 1], data[i + 2]];
    const max = Math.max(r, g, bl);
    const saturation = max ? (max - Math.min(r, g, bl)) / max : 0;
    if (data[i + 3] === 255 && max >= 60 && saturation >= 0.15) pixels.push(argbFromRgb(r, g, bl));
  }
  const [best] = Score.score(QuantizerCelebi.quantize(pixels, 128), { desired: 1, filter: true, fallbackColorARGB: argbFromHex("#0b57d0") });
  return hexFromArgb(best);
}

/** Three tones that preview what a seed produces (primary, secondary, tertiary containers). */
export function previewTones(seedHex: string): [string, string, string] {
  const s = new SchemeTonalSpot(Hct.fromInt(argbFromHex(seedHex)), false, 0);
  return [
    hexFromArgb(md.primary().getArgb(s)),
    hexFromArgb(md.secondaryContainer().getArgb(s)),
    hexFromArgb(md.tertiaryContainer().getArgb(s)),
  ];
}
