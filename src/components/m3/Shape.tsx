import type { CSSProperties, ReactNode } from "react";
import { shapes, type ShapeName } from "@/lib/shapes";

interface ShapeProps {
  shape: ShapeName;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** A box clipped to one of the Material 3 Expressive shapes. */
export function Shape({ shape, className = "", style, children }: ShapeProps) {
  return (
    <span className={`m3-shape ${className}`} style={{ ...style, clipPath: shapes[shape] }}>
      {children}
    </span>
  );
}
