import { useEffect, useRef } from "react";

/**
 * Thin Material 3 Expressive wavy indicator along the bottom of the app bar,
 * filled to how far the page has been scrolled. The wave's phase follows the
 * scroll position, so it rolls while you scroll and rests when you stop.
 */
export function ScrollProgress() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const el = svg.current;
      if (!el || !path.current) return;
      const width = el.clientWidth;
      el.setAttribute("viewBox", `0 0 ${width} 6`);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      const end = width * progress;
      const phase = window.scrollY / 6;
      let d = "";
      // Nothing to draw at the very top (a zero-length path would still show its round cap as a dot).
      if (end >= 2) for (let x = 0; x <= end; x += 2) d += `${x ? "L" : "M"}${x} ${(3 + 1.6 * Math.sin((x + phase) / 5)).toFixed(2)}`;
      path.current.setAttribute("d", d);
      el.style.opacity = window.scrollY > 8 ? "1" : "0";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-[3px] h-1.5 w-full overflow-visible text-primary opacity-0 transition-opacity duration-300"
      preserveAspectRatio="none"
    >
      <path ref={path} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
