import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { taper } from "./parts";

const ANTLER: readonly Point[] = [
  [17, 15],
  [12, 11],
  [6, 9],
  [3, 5],
  [6, 6],
  [7, 3],
  [10, 6],
  [12, 3],
  [14, 7],
  [17, 4],
  [18, 8],
  [21, 10],
];

export const megaloceros: CreatureArt = {
  palette: { body: "#8f6b47", accent: "#d9c9a2", belly: "#d1b38a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [22, 13],
        [26, 8],
        [30, 3],
        [32, 6],
        [35, 2],
        [37, 6],
        [40, 4],
        [41, 9],
        [44, 9],
        [40, 13],
        [32, 14],
        [25, 16],
      ],
      mix(c.accent, INK, 0.25),
    );
    taper(p, [28, 38], [26, 58], 4, 2.5, far);
    taper(p, [48, 38], [50, 58], 5, 2.5, far);
    p.rect(24, 57, 4, 3, far);
    p.rect(48, 57, 4, 3, far);
    p.polygon(
      [
        [50, 30],
        [54, 28],
        [53, 33],
      ],
      c.body,
    );
    p.ellipse([39, 34], 14, 8, c.body);
    p.ellipse([38, 39], 10, 2.5, c.belly);
    p.ellipse([51, 32], 3, 3, c.belly);
    p.polygon(
      [
        [26, 28],
        [32, 26],
        [36, 29],
      ],
      mix(c.body, INK, 0.2),
    );
    taper(p, [31, 38], [30, 58], 5, 3, c.body);
    taper(p, [46, 38], [46, 58], 6, 3, c.body);
    p.rect(28, 57, 4, 3, c.body);
    p.rect(44, 57, 4, 3, c.body);
    taper(p, [30, 32], [20, 18], 9, 6, c.body);
    p.polygon(
      [
        [24, 26],
        [28, 30],
        [30, 36],
        [26, 34],
      ],
      mix(c.body, INK, 0.25),
    );
    p.polygon(ANTLER, c.accent);
    p.polygon(
      [
        [22, 16],
        [26, 13],
        [25, 18],
      ],
      c.body,
    );
    p.polygon(
      [
        [8, 21],
        [16, 15],
        [22, 17],
        [22, 23],
        [17, 24],
        [10, 25],
      ],
      c.body,
    );
    p.ellipse([9, 22.5], 1.3, 1.1, mix(c.body, INK, 0.6));
    p.eye([17, 18]);
  },
};
