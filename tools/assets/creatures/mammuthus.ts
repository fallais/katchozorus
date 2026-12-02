import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { curve } from "./parts";

const COAT: readonly Point[] = [
  [18, 18],
  [26, 12],
  [34, 13],
  [44, 18],
  [54, 24],
  [59, 32],
  [59, 42],
  [57, 51],
  [54, 46],
  [51, 52],
  [47, 47],
  [43, 52],
  [39, 47],
  [35, 52],
  [31, 47],
  [27, 52],
  [23, 47],
  [20, 50],
  [17, 40],
];

const TUSK: readonly Point[] = [
  [16.5, 31],
  [13.5, 41],
  [8, 46],
  [3.5, 45],
  [2, 39],
  [3, 33],
  [4.5, 34],
  [5, 39],
  [7, 42],
  [10, 41.5],
  [12, 37],
  [13, 31],
];

const tusk = (dx: number, dy: number): Point[] => TUSK.map(([x, y]) => [x + dx, y + dy]);

export const mammuthus: CreatureArt = {
  palette: { body: "#6b4529", accent: "#ece0c2", belly: "#8f6340" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.rect(24, 40, 7, 18, far);
    p.rect(23, 57, 9, 3, far);
    p.rect(46, 40, 7, 18, far);
    p.rect(45, 57, 9, 3, far);
    p.polygon(COAT, c.body);
    p.polygon(
      [
        [26, 38],
        [34, 41],
        [44, 40],
        [40, 44],
        [34, 42],
        [28, 43],
      ],
      c.belly,
    );
    p.polygon(
      [
        [28, 42],
        [36, 42],
        [35, 52],
        [37, 57],
        [27, 57],
        [29, 51],
      ],
      c.body,
    );
    p.rect(26, 56, 11, 4, c.body);
    p.polygon(
      [
        [49, 40],
        [57, 40],
        [56, 52],
        [57, 57],
        [49, 57],
        [50, 50],
      ],
      c.body,
    );
    p.rect(48, 56, 10, 4, c.body);
    p.polygon(
      [
        [10, 22],
        [14, 12],
        [22, 9],
        [26, 13],
        [27, 26],
        [24, 34],
        [20, 38],
        [12, 36],
        [9, 30],
      ],
      c.body,
    );
    p.polygon(tusk(4, -1), mix(c.accent, INK, 0.3));
    curve(
      p,
      [
        [11, 30],
        [8, 38],
        [7, 46],
        [9, 52],
        [12, 54],
      ],
      6,
      3,
      c.body,
    );
    p.polygon(tusk(0, 0), c.accent);
    p.eye([15, 22]);
  },
};
