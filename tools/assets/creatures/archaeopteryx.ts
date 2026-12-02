import type { Point } from "../painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

/**
 * A broad wing traced along its leading edge, with a trailing edge cut into flight feathers that
 * sweep back towards the tail.
 */
function featheredWing(shoulder: Point, tip: Point, feathers: number, width: number): Point[] {
  const [sx, sy] = shoulder;
  const [tx, ty] = tip;
  const length = Math.hypot(tx - sx, ty - sy) || 1;
  const nx = (sy - ty) / length;
  const ny = (tx - sx) / length;
  const trailing: Point[] = [];
  for (let i = 0; i <= feathers; i += 1) {
    const t = i / feathers;
    const x = sx + (tx - sx) * t;
    const y = sy + (ty - sy) * t;
    const reach = width * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t * 1.3)));
    trailing.push([x + nx * reach, y + ny * reach]);
    if (i < feathers) {
      const notch = (i + 0.5) / feathers;
      const mx = sx + (tx - sx) * notch;
      const my = sy + (ty - sy) * notch;
      trailing.push([mx + nx * reach * 0.6, my + ny * reach * 0.6]);
    }
  }
  return [shoulder, tip, ...trailing.reverse()];
}

export const archaeopteryx: CreatureArt = {
  palette: { body: "#35353d", accent: "#6f6878", belly: "#a8a1a8" },
  draw: (p, c) => {
    p.polygon(featheredWing([36, 38], [56, 10], 5, 11), mix(c.accent, INK, 0.3));
    p.polygon(
      [
        [40, 41],
        [50, 38],
        [62, 43],
        [50, 50],
        [40, 47],
      ],
      c.accent,
    );
    p.line([40, 44], [60, 44], 1.5, c.body);
    p.line([36, 46], [40, 54], 2, mix(c.body, INK, 0.3));
    p.ellipse([33, 42], 9, 6, c.body);
    p.ellipse([31, 45], 6, 2.5, c.belly);
    p.polygon(featheredWing([28, 39], [22, 5], 6, 14), c.accent);
    p.line([28, 39], [22, 5], 2, c.body);
    p.line([22, 10], [18, 7], 1.2, INK);
    p.line([23, 12], [19, 12], 1.2, INK);
    p.line([33, 46], [35, 55], 2, c.body);
    p.polygon(
      [
        [26, 41],
        [22, 34],
        [18, 34],
        [20, 42],
      ],
      c.body,
    );
    p.polygon(
      [
        [6, 36],
        [12, 31],
        [20, 31],
        [22, 36],
        [18, 39],
        [8, 38],
      ],
      c.body,
    );
    p.line([7, 37], [16, 37], 1, c.belly);
    p.eye([16, 34]);
  },
};
