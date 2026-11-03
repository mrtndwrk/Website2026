import { shapes, type ShapeName } from "./shapes";

// Intro animation for the hero: the portrait blooms from a dot through two
// Material shapes, the small shapes pop in, "Complex tools." snaps from a
// jumble into a clean line, and a wavy line under "Made clear." draws in and
// straightens. Plays on every page load, never with reduced motion. Only
// transforms, opacity and clip-path animate, so nothing shifts and every
// button works from the first frame.
//
// The intro is set to its first frame right away but held paused until the
// hero is actually on screen in a visible tab: a page loaded in a background
// tab, or in a frame that isn't shown yet, would otherwise play it unseen.

const EMPHASIZED = "cubic-bezier(0.2, 0, 0, 1)";

// The intro runs in phases, one thing at a time: the headline (with the intro
// text and buttons), then the portrait, then the small shapes. Start times in ms.
const PHASE = { headline: 0, portrait: 1500, pieces: 2300, hint: 2900 };

export function shouldPlayHeroIntro(): boolean {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The same polygon as the shape library, scaled around its center. */
function scaled(name: ShapeName, factor: number): string {
  return shapes[name].replace(/(-?[\d.]+)% (-?[\d.]+)%/g, (_, x, y) => {
    const sx = 50 + (parseFloat(x) - 50) * factor;
    const sy = 50 + (parseFloat(y) - 50) * factor;
    return `${sx.toFixed(2)}% ${sy.toFixed(2)}%`;
  });
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Puts the hero in the intro's first frame, plays it once the hero is visible,
 * and returns a function that stops it.
 */
export function playHeroIntro(hero: HTMLElement): () => void {
  const spring = getComputedStyle(document.documentElement).getPropertyValue("--ease-spring").trim() || EMPHASIZED;
  const running: Animation[] = [];
  const play = (el: Element | null, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    if (!el) return;
    const animation = el.animate(frames, { fill: "backwards", ...options });
    animation.pause(); // held at the first frame until the hero is visible
    running.push(animation);
  };

  // Phase 2: the portrait blooms from a dot, through clover and sunny, into its cookie shape.
  play(hero.querySelector("[data-intro=portrait]"), [
    { clipPath: scaled("circle", 0) }, // nothing visible while it waits for its phase
    { clipPath: scaled("clover", 0.7), offset: 0.35 },
    { clipPath: scaled("sunny", 1.05), offset: 0.7 },
    { clipPath: shapes.cookie9 },
  ], { duration: 1000, delay: PHASE.portrait, easing: EMPHASIZED });
  // The image rests at scale 1.04 (set in the component), so the zoom ends there.
  play(hero.querySelector("[data-intro=portrait] img"), [{ scale: 1.3 }, { scale: 1.04 }], { duration: 1100, delay: PHASE.portrait, easing: EMPHASIZED });

  // Phase 3: the small shapes pop in one by one.
  hero.querySelectorAll("[data-intro=piece]").forEach((el, i) =>
    play(el, [{ scale: 0, rotate: "-120deg" }, { scale: 1, rotate: "0deg" }], { duration: 700, delay: PHASE.pieces + i * 150, easing: spring }),
  );

  // Phase 1: "Complex tools." starts jumbled and snaps into line, letters in random order.
  const chars = [...hero.querySelectorAll("[data-intro=char]")];
  const order = chars.map((_, i) => i).sort(() => Math.random() - 0.5);
  chars.forEach((el, i) =>
    play(el, [
      { translate: `${rand(-14, 14)}px ${rand(-16, 16)}px`, rotate: `${rand(-35, 35)}deg`, opacity: 0.35 },
      { translate: "0 0", rotate: "0deg", opacity: 1 },
    ], { duration: 650, delay: PHASE.headline + order.indexOf(i) * 28, easing: spring }),
  );

  // Phase 1: "Made clear." rises in, crisp.
  hero.querySelectorAll("[data-intro=clear-word]").forEach((el, i) =>
    play(el, [{ opacity: 0, translate: "0 0.4em" }, { opacity: 1, translate: "0 0" }], { duration: 500, delay: PHASE.headline + 450 + i * 90, easing: EMPHASIZED }),
  );

  // Phase 1: the intro text and buttons follow the headline; the shape hint comes last.
  play(hero.querySelector("[data-intro=lead]"), [{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }], { duration: 500, delay: PHASE.headline + 900, easing: EMPHASIZED });
  play(hero.querySelector("[data-intro=actions]"), [{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }], { duration: 500, delay: PHASE.headline + 990, easing: EMPHASIZED });
  play(hero.querySelector("[data-intro=hint]"), [{ opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }], { duration: 400, delay: PHASE.hint, easing: spring });

  // Phase 1: the wavy line under "Made clear." draws in, then straightens and fades.
  let frame = 0;
  const svg = hero.querySelector<SVGSVGElement>("[data-intro=wave]");
  const path = svg?.querySelector("path");
  const startWave = () => {
    if (!svg || !path) return;
    const start = performance.now() + PHASE.headline + 650;
    const step = (now: number) => {
      const t = now - start;
      if (t >= 0) {
        const draw = 1 - Math.pow(1 - Math.min(1, t / 450), 3);
        const flatten = Math.min(1, Math.max(0, (t - 550) / 500));
        const amplitude = 5 * Math.pow(1 - flatten, 3);
        const end = 300 * draw;
        let d = "";
        for (let x = 0; x <= end; x += 3) d += `${x ? "L" : "M"}${x} ${(7 + amplitude * Math.sin(x / 9)).toFixed(2)}`;
        path.setAttribute("d", d);
        svg.style.opacity = t > 1350 ? String(Math.max(0, 1 - (t - 1350) / 400)) : "1";
      }
      if (t < 1800) frame = requestAnimationFrame(step);
      else svg.style.opacity = "0";
    };
    frame = requestAnimationFrame(step);
  };

  // Start once the hero is on screen and the tab is in front. While paused the
  // intro text and buttons are invisible, so there are safety nets: the first
  // scroll, tap or key press starts it, and so does a timer that runs while the
  // tab is in front.
  let started = false;
  let fallback = 0;
  const interactions = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"] as const;
  const cleanupWaiting = () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    interactions.forEach((type) => window.removeEventListener(type, startNow));
    window.clearTimeout(fallback);
  };
  const startNow = () => {
    if (started) return;
    started = true;
    cleanupWaiting();
    running.forEach((a) => a.play());
    startWave();
  };
  const startIfVisible = () => {
    if (document.visibilityState === "visible") startNow();
  };
  let inView = false;
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) startIfVisible();
  }, { threshold: 0.3 });
  const armFallback = () => {
    window.clearTimeout(fallback);
    if (document.visibilityState === "visible") fallback = window.setTimeout(startNow, 4000);
  };
  const onVisibility = () => {
    if (inView) startIfVisible();
    armFallback();
  };
  observer.observe(hero);
  document.addEventListener("visibilitychange", onVisibility);
  interactions.forEach((type) => window.addEventListener(type, startNow, { passive: true, once: true }));
  armFallback();

  return () => {
    cleanupWaiting();
    running.forEach((a) => a.cancel());
    cancelAnimationFrame(frame);
    if (svg) svg.style.opacity = "0";
  };
}
