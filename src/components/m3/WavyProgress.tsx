import { useEffect, useRef } from "react";

interface WavyProgressProps {
  /** The value the indicator represents, announced to assistive tech. */
  value: number;
  /** How much of the track is drawn right now (0–100); defaults to `value`. Lets the fill animate. */
  fill?: number;
  label: string;
}

/** Material 3 Expressive wavy linear progress indicator. */
export function WavyProgress({ value, fill = value, label }: WavyProgressProps) {
  const path = useRef<SVGPathElement>(null);
  const width = 300;
  const end = (width * fill) / 100;
  // Read by the animation loop each frame, so a changing fill doesn't restart the wave.
  const endRef = useRef(end);
  endRef.current = end;
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phase = 0;
    let frame = 0;
    const draw = () => {
      let d = "";
      for (let x = 0; x <= endRef.current; x += 3) {
        const y = 11 + 4.5 * Math.sin((x + phase) / 7);
        d += `${x ? "L" : "M"}${x} ${y.toFixed(2)}`;
      }
      path.current?.setAttribute("d", d);
    };
    redraw.current = draw;
    const loop = () => {
      draw();
      phase += 0.6;
      frame = requestAnimationFrame(loop);
    };
    if (reduce) draw();
    else loop();
    return () => cancelAnimationFrame(frame);
  }, []);

  // Without the loop (reduced motion) the path still has to follow the fill.
  useEffect(() => redraw.current(), [end]);

  return (
    <svg
      viewBox={`0 0 ${width} 22`}
      preserveAspectRatio="none"
      className="block h-[22px] w-full overflow-visible"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      {fill < 100 && (
        <line x1={Math.min(end + 10, width - 4)} y1="11" x2={width - 4} y2="11" stroke="currentColor" strokeOpacity=".22" strokeWidth="6" strokeLinecap="round" />
      )}
      <path ref={path} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
