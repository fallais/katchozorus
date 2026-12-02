import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const nothosaurus: CreatureArt = {
  palette: { body: "#4f6f80", accent: "#2f4a5c", belly: "#c8d8cf" },
  draw: (p, c) => {
    taper(p, [34, 43], [28, 51], 6, 3, c.accent);
    taper(p, [47, 43], [55, 49], 6, 3, c.accent);
    curve(
      p,
      [
        [48, 41],
        [55, 44],
        [62, 45],
      ],
      9,
      2,
      c.body,
    );
    p.ellipse([39, 41], 11, 6, c.body);
    p.ellipse([39, 44], 8, 2, c.belly);
    curve(
      p,
      [
        [30, 40],
        [23, 35],
        [16, 32],
      ],
      8,
      5,
      c.body,
    );
    p.polygon(
      [
        [37, 44],
        [32, 52],
        [26, 55],
        [31, 45],
      ],
      c.body,
    );
    p.polygon(
      [
        [48, 44],
        [54, 50],
        [59, 52],
        [52, 43],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 34],
        [10, 30],
        [16, 29],
        [19, 33],
        [15, 37],
        [3, 37],
      ],
      c.body,
    );
    p.line([3, 35], [15, 35], 1, c.accent);
    for (const x of [4, 7, 10]) {
      p.polygon(
        [
          [x, 35],
          [x + 1, 37],
          [x + 2, 35],
        ],
        c.belly,
      );
    }
    p.eye([13, 32]);
  },
};
