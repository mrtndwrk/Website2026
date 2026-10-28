import { useEffect, useState } from "react";
import { shapes, type ShapeName } from "@/lib/shapes";

// Material 3 Expressive loading indicator: a small shape that keeps morphing
// through the shape library while it turns.
const sequence: ShapeName[] = ["cookie9", "sunny", "clover", "cookie6", "squircle", "cookie4"];

export function LoadingIndicator({ size = 22 }: { size?: number }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % sequence.length), 450);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-current [animation:turn_1.6s_linear_infinite]"
      style={{
        width: size,
        height: size,
        clipPath: shapes[sequence[step]],
        transition: "clip-path 0.45s var(--ease-spring)",
      }}
    />
  );
}
