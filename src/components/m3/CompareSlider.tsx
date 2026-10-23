import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

interface Img {
  src: string;
  srcSet: string;
  label: string;
}

interface CompareSliderProps {
  before: Img;
  after: Img;
  /** Describes what is being compared, for assistive tech. */
  label: string;
}

/**
 * Before/after comparison: the "before" image sits on top and is revealed up
 * to the handle. A native range input drives it, so dragging, tapping,
 * clicking and the keyboard all work.
 */
export function CompareSlider({ before, after, label }: CompareSliderProps) {
  const [pos, setPos] = useState(50);
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Nudge the handle once when it first comes into view, to show it can be dragged.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          if (touched.current) return;
          const t = Math.min(1, (now - start) / 1400);
          setPos(50 - 18 * Math.sin(t * Math.PI) * (1 - t * 0.3));
          if (t < 1) frame = requestAnimationFrame(tick);
          else setPos(50);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const imgClass = "absolute inset-0 block h-full w-full object-cover object-top";

  return (
    <div ref={root} className="relative aspect-[2/1] w-full select-none overflow-hidden rounded-[18px] bg-surface-high">
      <img src={after.src} srcSet={after.srcSet} sizes="(min-width: 900px) 800px, 100vw" alt="" loading="lazy" className={imgClass} />
      <img
        src={before.src}
        srcSet={before.srcSet}
        sizes="(min-width: 900px) 800px, 100vw"
        alt=""
        loading="lazy"
        className={imgClass}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-inverse-surface/85 px-3 py-1 text-xs font-medium text-inverse-on-surface">
        {before.label}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-inverse-surface/85 px-3 py-1 text-xs font-medium text-inverse-on-surface">
        {after.label}
      </span>

      <span className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-primary" style={{ left: `${pos}%` }} aria-hidden="true" />
      <span
        className="pointer-events-none absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-primary text-on-primary shadow-[0_2px_8px_rgb(0_0_0/0.25)]"
        style={{ left: `${pos}%` }}
        aria-hidden="true"
      >
        <span className="flex">
          <Icon name="chevron_left" size={20} />
          <Icon name="chevron_right" size={20} />
        </span>
      </span>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => {
          touched.current = true;
          setPos(+e.target.value);
        }}
        onPointerDown={() => (touched.current = true)}
        aria-label={label}
        aria-valuetext={`${Math.round(pos)}% ${before.label}, ${100 - Math.round(pos)}% ${after.label}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
