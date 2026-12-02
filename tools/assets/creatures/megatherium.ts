import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { taper } from "./parts";

const COAT: readonly Point[] = [
  [20, 20],
  [26, 15],
  [34, 16],
  [42, 24],
  [48, 36],
  [50, 47],
  [46, 54],
  [42, 51],
  [38, 55],
  [34, 51],
  [29, 54],
  [27, 48],
  [23, 47],
  [24, 42],
  [20, 40],
  [22, 35],
  [18, 32],
  [21, 27],
  [17, 24],
];

export const megatherium: CreatureArt = {
  palette: { body: "#715a43", accent: "#2f2722", belly: "#a08568" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    taper(p, [30, 20], [25, 6], 7, 5, far);
    p.polygon(
      [
        [27, 6],
        [22, 2],
        [23, 6],
        [19, 3],
        [21, 7],
        [17, 6],
        [23, 9],
      ],
      c.accent,
    );
    p.polygon(
      [
        [27, 48],
        [26, 57],
        [20, 57],
        [20, 60],
        [32, 60],
        [33, 49],
      ],
      far,
    );
    taper(p, [44, 46], [60, 58], 12, 6, c.body);
    p.polygon(COAT, c.body);
    p.polygon(
      [
        [26, 26],
        [33, 28],
        [40, 38],
        [41, 46],
        [35, 48],
        [29, 40],
      ],
      c.belly,
    );
    p.polygon(
      [
        [36, 42],
        [45, 42],
        [44, 56],
        [46, 57],
        [46, 60],
        [32, 60],
        [34, 56],
        [35, 52],
      ],
      c.body,
    );
    taper(p, [30, 24], [19, 35], 9, 6, c.body);
    p.polygon(
      [
        [22, 34],
        [14, 41],
        [18, 39],
        [15, 46],
        [20, 40],
        [19, 47],
        [23, 39],
      ],
      c.accent,
    );
    p.ellipse([17, 18], 6.5, 5.5, c.body);
    p.polygon(
      [
        [6, 16],
        [12, 13],
        [13, 23],
        [7, 22],
      ],
      c.body,
    );
    p.ellipse([7, 17], 1.4, 1.2, mix(c.accent, INK, 0.3));
    p.eye([15, 16]);
  },
};
