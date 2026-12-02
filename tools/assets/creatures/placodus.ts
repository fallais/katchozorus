import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const placodus: CreatureArt = {
  palette: { body: "#6b5b46", accent: "#bfa77c", belly: "#dccaa2" },
  draw: (p, c) => {
    taper(p, [26, 46], [21, 54], 6, 4, c.body);
    taper(p, [44, 46], [50, 53], 6, 4, c.body);
    curve(
      p,
      [
        [46, 41],
        [54, 44],
        [62, 47],
      ],
      11,
      2,
      c.body,
    );
    for (const [x, y] of [
      [20, 33],
      [26, 31],
      [32, 30],
      [38, 31],
      [44, 33],
      [50, 37],
    ] as const) {
      p.ellipse([x, y], 2.5, 2, c.accent);
    }
    p.ellipse([34, 40], 16, 9, c.body);
    p.ellipse([33, 45], 12, 3, c.belly);
    p.polygon(
      [
        [30, 46],
        [26, 55],
        [20, 57],
        [25, 47],
      ],
      c.body,
    );
    p.polygon(
      [
        [44, 46],
        [50, 53],
        [55, 54],
        [48, 45],
      ],
      c.body,
    );
    p.ellipse([14, 39], 8, 6, c.body);
    p.polygon(
      [
        [4, 38],
        [10, 35],
        [12, 44],
        [5, 43],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 41],
        [5, 40],
        [5, 43],
        [3, 43],
      ],
      c.belly,
    );
    p.line([5, 42], [14, 43], 1, c.accent);
    p.eye([12, 37]);
  },
};
