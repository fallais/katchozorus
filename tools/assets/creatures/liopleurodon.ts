import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const liopleurodon: CreatureArt = {
  palette: { body: "#4a4f63", accent: "#2c3040", belly: "#cdc6b2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [36, 47],
        [42, 47],
        [36, 53],
        [28, 57],
        [27, 55],
      ],
      far,
    );
    p.polygon(
      [
        [50, 47],
        [55, 46],
        [62, 53],
        [60, 55],
      ],
      far,
    );
    taper(p, [50, 42], [62, 45], 7, 2, c.body);
    p.ellipse([39, 42], 14, 9, c.body);
    p.ellipse([38, 47], 11, 3, c.belly);
    p.polygon(
      [
        [2, 40],
        [8, 35],
        [20, 32],
        [28, 34],
        [30, 42],
        [26, 48],
        [12, 47],
        [3, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 43],
        [24, 43],
        [24, 47],
        [12, 47],
        [4, 44],
      ],
      c.belly,
    );
    for (const x of [6, 10, 14, 18]) {
      p.polygon(
        [
          [x, 42],
          [x + 1, 44.5],
          [x + 2, 42],
        ],
        c.belly,
      );
    }
    p.line([3, 42], [24, 42], 1, c.accent);
    p.polygon(
      [
        [29, 47],
        [38, 47],
        [32, 53],
        [19, 58],
        [17, 56],
      ],
      c.accent,
    );
    p.polygon(
      [
        [44, 48],
        [51, 47],
        [58, 57],
        [54, 57],
      ],
      c.accent,
    );
    p.eye([20, 36]);
  },
};
