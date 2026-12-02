import type { CreatureArt } from "./painter";
import type { Point } from "../painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const STEPS = 24;

const spineAt = (t: number): Point => [9 + t * 51, 41 + Math.sin(t * Math.PI * 1.8 + 0.4) * 4];
const bodyHalf = (t: number): number => 5.5 * (1 - t) ** 0.7 + 0.5;
const finHalf = (t: number): number =>
  bodyHalf(t) + 4.5 * Math.sin(Math.PI * t) ** 2 * (t > 0.2 ? 1 : 0);

const ribbon = (half: (t: number) => number, from: number): Point[] => {
  const upper: Point[] = [];
  const lower: Point[] = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const t = from + ((1 - from) * i) / STEPS;
    const [x, y] = spineAt(t);
    const h = half(t);
    upper.push([x, y - h]);
    lower.push([x, y + h]);
  }
  return [...upper, ...lower.reverse()];
};

export const pikaia: CreatureArt = {
  palette: { body: "#9db4b4", accent: "#d8a27c", belly: "#e2eae2" },
  draw: (p, c) => {
    p.polygon(ribbon(finHalf, 0.15), c.accent);
    p.polygon(ribbon(bodyHalf, 0), c.body);
    p.polygon(
      ribbon((t) => bodyHalf(t) * 0.3, 0.05).map(([x, y]) => [x, y + bodyHalf(0) * 0.45]),
      c.belly,
    );
    const myomere = mix(c.body, INK, 0.25);
    for (let i = 2; i <= 9; i += 1) {
      const t = i / 11;
      const [x, y] = spineAt(t);
      const h = bodyHalf(t) - 1;
      p.line([x + 1.5, y - h], [x - 1, y], 1, myomere);
      p.line([x - 1, y], [x + 1.5, y + h], 1, myomere);
    }
    const [hx, hy] = spineAt(0);
    p.line([hx - 3, hy - 2], [hx - 6, hy - 5], 1, c.body);
    p.line([hx - 3, hy + 1], [hx - 6, hy + 3], 1, c.body);
    p.ellipse([hx - 1, hy], 4, 4, c.body);
    p.eye([hx - 2, hy - 1]);
  },
};
