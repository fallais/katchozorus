import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A whale with legs: crocodile-long jaws, a sleek furred body and great paddle feet behind. */
export const ambulocetus: CreatureArt = {
  palette: { body: "#6d6a58", accent: "#3b3a33", belly: "#cfc6a4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    curve(
      p,
      [
        [44, 46],
        [54, 49],
        [63, 55],
      ],
      11,
      2,
      c.body,
    );
    taper(p, [28, 49], [27, 57], 6, 4, far);
    p.polygon(
      [
        [20, 57],
        [29, 56],
        [30, 60],
        [18, 60],
      ],
      far,
    );
    taper(p, [47, 50], [53, 56], 7, 4, far);
    p.polygon(
      [
        [49, 55],
        [58, 56],
        [62, 60],
        [47, 60],
      ],
      far,
    );
    p.polygon(
      [
        [20, 40],
        [28, 37],
        [40, 38],
        [49, 42],
        [51, 49],
        [44, 55],
        [28, 55],
        [19, 50],
      ],
      c.body,
    );
    p.ellipse([33, 53], 12, 2.8, c.belly);
    p.patchColor = c.accent;
    for (const [x, y] of [
      [29, 40],
      [35, 41],
      [41, 41],
      [46, 44],
    ] as const)
      p.ellipse([x, y], 2, 1.3, c.accent);
    p.patchColor = c.belly;
    taper(p, [24, 48], [20, 57], 7, 5, c.body);
    p.polygon(
      [
        [13, 56],
        [23, 56],
        [24, 60],
        [10, 60],
      ],
      c.body,
    );
    taper(p, [43, 48], [41, 56], 9, 5, c.body);
    p.polygon(
      [
        [36, 55],
        [44, 55],
        [46, 60],
        [28, 60],
      ],
      c.body,
    );
    taper(p, [26, 44], [18, 40], 14, 11, c.body);
    p.polygon(
      [
        [0, 42],
        [3, 39],
        [12, 36],
        [18, 33],
        [24, 36],
        [24, 45],
        [14, 47],
        [2, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [1, 44.5],
        [15, 43.5],
        [21, 44],
        [14, 47.5],
        [3, 47],
      ],
      c.belly,
    );
    p.line([1, 43.5], [16, 42.5], 0.9, mix(c.body, INK, 0.6));
    for (const x of [2, 6, 10])
      p.polygon(
        [
          [x, 43.5],
          [x + 2, 43.3],
          [x + 1, 46],
        ],
        WHITE,
      );
    p.ellipse([2.5, 39.8], 1.5, 1, INK);
    p.eye([16, 36]);
  },
};
