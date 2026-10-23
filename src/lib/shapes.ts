// Material 3 Expressive shape library, approximated as polar curves.
// Every shape uses the same number of points, so CSS can morph clip-path
// from one shape to another.

const POINTS = 96;

function polygon(radius: (t: number) => number): string {
  const pts: string[] = [];
  for (let i = 0; i < POINTS; i++) {
    const t = (i / POINTS) * Math.PI * 2;
    const r = radius(t);
    const x = 50 + r * Math.cos(t - Math.PI / 2);
    const y = 50 + r * Math.sin(t - Math.PI / 2);
    pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }
  return `polygon(${pts.join(",")})`;
}

export const shapes = {
  circle: polygon(() => 50),
  cookie9: polygon((t) => 46 + 4 * Math.cos(9 * t)),
  cookie6: polygon((t) => 45 + 5 * Math.cos(6 * t)),
  cookie4: polygon((t) => 44 + 6 * Math.cos(4 * t)),
  clover: polygon((t) => 38 + 12 * Math.abs(Math.cos(2 * t))),
  sunny: polygon((t) => 45 + 5 * Math.cos(8 * t)),
  squircle: polygon((t) => {
    const c = Math.abs(Math.cos(t));
    const s = Math.abs(Math.sin(t));
    return (50 / Math.pow(c ** 4 + s ** 4, 1 / 4)) * 0.78;
  }),
};

export type ShapeName = keyof typeof shapes;

/** Order the hero shapes cycle through when tapped. */
export const shapeCycle: ShapeName[] = ["cookie9", "clover", "sunny", "cookie6", "squircle", "circle", "cookie4"];
