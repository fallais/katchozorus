import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import type { Point } from "../painter";

export const archelon: CreatureArt = {
  palette: { body: "#5e6b4b", accent: "#3c4633", belly: "#d2c79c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [18, 40],
        [6, 30],
        [12, 30],
        [24, 38],
      ],
      far,
    );
    p.polygon(
      [
        [50, 44],
        [60, 50],
        [54, 52],
        [46, 46],
      ],
      far,
    );
    const shell: Point[] = [];
    for (let angle = 0; angle <= Math.PI; angle += Math.PI / 16) {
      shell.push([36 + Math.cos(angle) * 20, 44 - Math.sin(angle) * 14]);
    }
    p.polygon(shell, c.body);
    p.ellipse([36, 45], 19, 4, c.belly);
    for (const [from, to] of [
      [
        [20, 40],
        [52, 40],
      ],
      [
        [22, 35],
        [50, 35],
      ],
      [
        [27, 31],
        [46, 31],
      ],
    ] as const) {
      p.line(from, to, 1, c.accent);
    }
    p.polygon(
      [
        [48, 45],
        [58, 54],
        [52, 54],
        [44, 47],
      ],
      c.body,
    );
    p.polygon(
      [
        [14, 41],
        [22, 41],
        [42, 52],
        [40, 56],
        [32, 55],
      ],
      c.body,
    );
    p.line([18, 40], [10, 38], 5, c.body);
    p.ellipse([8, 37], 6, 5, c.body);
    p.polygon(
      [
        [5, 33],
        [2, 36],
        [2, 41],
        [5, 39],
        [7, 40],
      ],
      c.accent,
    );
    p.eye([8, 35]);
  },
};
