import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

const SPINE: readonly Point[] = [
  [13, 37],
  [20, 36],
  [27, 38],
  [34, 42],
  [41, 45],
  [48, 44],
  [54, 40],
  [59, 36],
];

/**
 * One polygon around the whole spine, rather than chained segments, so the long body reads as a
 * single smooth eel-like shape without contour lines at every joint.
 */
function ribbon(path: readonly Point[], startWidth: number, endWidth: number): Point[] {
  const upper: Point[] = [];
  const lower: Point[] = [];
  path.forEach((point, i) => {
    const prev = path[Math.max(0, i - 1)] ?? point;
    const next = path[Math.min(path.length - 1, i + 1)] ?? point;
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const length = Math.hypot(dx, dy) || 1;
    const half = (startWidth + ((endWidth - startWidth) * i) / (path.length - 1)) / 2;
    upper.push([point[0] + (dy / length) * half, point[1] - (dx / length) * half]);
    lower.push([point[0] - (dy / length) * half, point[1] + (dx / length) * half]);
  });
  return [...upper, ...lower.reverse()];
}

export const basilosaurus: CreatureArt = {
  palette: { body: "#5e6e78", accent: "#3f4d57", belly: "#b8c4c6" },
  draw: (p, c) => {
    p.polygon(
      [
        [18, 41],
        [14, 48],
        [18, 48],
        [22, 42],
      ],
      mix(c.accent, INK, 0.2),
    );
    p.polygon(
      [
        [57, 37],
        [60, 29],
        [62, 31],
        [60, 37],
        [62, 44],
        [60, 45],
      ],
      c.accent,
    );
    p.polygon(ribbon(SPINE, 10, 3), c.body);
    p.polygon(
      ribbon(
        SPINE.slice(0, 6).map(([x, y]) => [x, y + 3]),
        3,
        1.5,
      ),
      c.belly,
    );
    p.line([40, 47], [42, 51], 1.6, c.accent);
    p.polygon(
      [
        [21, 41],
        [17, 49],
        [21, 49],
        [25, 42],
      ],
      c.accent,
    );
    p.polygon(
      [
        [2, 35],
        [7, 32],
        [14, 32],
        [17, 36],
        [16, 38],
        [2, 38],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 41],
        [16, 39],
        [17, 42],
        [12, 44],
        [4, 43],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 38],
        [16, 37.5],
        [16, 39.5],
        [3, 41],
      ],
      mix(c.body, INK, 0.65),
    );
    for (let x = 3; x <= 13; x += 2.5) {
      p.polygon(
        [
          [x, 37.5],
          [x + 0.8, 39.5],
          [x + 1.6, 37.5],
        ],
        WHITE,
      );
      p.polygon(
        [
          [x + 0.6, 40.7],
          [x + 1.4, 38.9],
          [x + 2.2, 40.5],
        ],
        WHITE,
      );
    }
    p.eye([12, 34.5]);
  },
};
