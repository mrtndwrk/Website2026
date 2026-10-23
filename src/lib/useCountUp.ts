import { useEffect, useRef, useState } from "react";

/**
 * Counts from `from` to `to` once the element is on screen. Counting down
 * works too (from 0 to a negative target). With reduced motion the final
 * value shows immediately.
 */
export function useCountUp<T extends Element>(to: number, { from = 0, duration = 4000 } = {}) {
  const ref = useRef<T>(null);
  const [value, setValue] = useState(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setValue(to);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 2); // gentle ease-out: a steady climb that settles at the end
          setValue(from + (to - from) * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, from, duration]);

  return [ref, value] as const;
}
