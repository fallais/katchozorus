import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { Point } from "../painter";
import type { CreatureArt } from "./painter";

function ribbon(path: readonly Point[], startWidth: number, endWidth: number): Point[] {
  const left: Point[] = [];
  const right: Point[] = [];
  path.forEach(([x, y], i) => {
    const prev = path[Math.max(0, i - 1)] ?? [x, y];
    const next = path[Math.min(path.length - 1, i + 1)] ?? [x, y];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const length = Math.hypot(dx, dy) || 1;
    const half = (startWidth + ((endWidth - startWidth) * i) / (path.length - 1)) / 2;
    left.push([x - (dy / length) * half, y + (dx / length) * half]);
    right.push([x + (dy / length) * half, y - (dx / length) * half]);
  });
  return [...left, ...right.reverse()];
}

export const elasmosaurus: CreatureArt = {
  palette: { body: "#4f7a6a", accent: "#2f4f45", belly: "#cad6b8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [36, 41],
        [41, 42],
        [32, 49],
        [28, 48],
      ],
      far,
    );
    p.polygon(
      [
        [51, 42],
        [55, 42],
        [48, 48],
        [45, 47],
      ],
      far,
    );
    p.polygon(
      [
        [54, 38],
        [62, 41],
        [55, 44],
      ],
      c.body,
    );
    p.ellipse([46, 40], 11, 6, c.body);
    p.ellipse([46, 43], 8, 2.5, c.belly);
    p.polygon(
      ribbon(
        [
          [40, 39],
          [30, 37],
          [22, 32],
          [16, 25],
          [12, 18],
          [10, 13],
        ],
        8,
        3.5,
      ),
      c.body,
    );
    p.polygon(
      [
        [38, 42],
        [44, 42],
        [54, 47],
        [54, 50],
        [50, 50],
      ],
      c.body,
    );
    p.polygon(
      [
        [52, 42],
        [56, 42],
        [62, 46],
        [62, 49],
        [59, 49],
      ],
      c.body,
    );
    p.ellipse([9, 12], 5, 3.5, c.body);
    p.polygon(
      [
        [2, 13],
        [7, 10],
        [7, 15],
      ],
      c.body,
    );
    p.eye([9, 11]);
  },
};
