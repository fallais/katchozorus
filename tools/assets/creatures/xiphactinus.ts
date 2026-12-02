import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

export const xiphactinus: CreatureArt = {
  palette: { body: "#5d7f90", accent: "#36505f", belly: "#d8e0e2" },
  draw: (p, c) => {
    p.polygon(
      [
        [50, 38],
        [62, 25],
        [58, 39],
        [62, 53],
      ],
      c.accent,
    );
    p.polygon(
      [
        [38, 32],
        [42, 24],
        [46, 33],
      ],
      c.accent,
    );
    p.polygon(
      [
        [12, 33],
        [20, 30],
        [34, 30],
        [48, 35],
        [54, 38],
        [48, 42],
        [34, 46],
        [20, 46],
        [12, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [16, 43],
        [26, 41],
        [40, 41],
        [52, 39],
        [48, 42],
        [34, 46],
        [20, 46],
      ],
      c.belly,
    );
    p.polygon(
      [
        [38, 44],
        [44, 44],
        [42, 50],
      ],
      c.accent,
    );
    p.polygon(
      [
        [22, 40],
        [28, 39],
        [36, 48],
      ],
      c.accent,
    );
    p.polygon(
      [
        [4, 27],
        [6, 31],
        [6, 33],
        [14, 36],
        [20, 37],
        [20, 41],
        [14, 41],
        [8, 38],
      ],
      mix(c.accent, INK, 0.6),
    );
    p.polygon(
      [
        [2, 26],
        [4, 27],
        [8, 38],
        [14, 41],
        [20, 41],
        [20, 46],
        [12, 46],
        [5, 40],
        [1, 32],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 33],
        [6, 40],
        [12, 45],
        [8, 45],
        [3, 39],
      ],
      c.belly,
    );
    p.polygon(
      [
        [6, 31],
        [12, 28],
        [20, 29],
        [20, 37],
        [14, 36],
        [6, 33],
      ],
      c.body,
    );
    for (const fang of [
      [
        [2.5, 27],
        [5, 27.5],
        [3, 22.5],
      ],
      [
        [6, 35],
        [8.5, 37],
        [8, 32.5],
      ],
      [
        [9, 34],
        [11.5, 35],
        [10.5, 38.5],
      ],
    ] as const) {
      p.polygon(fang, WHITE);
    }
    p.line([20, 31], [20, 45], 1, mix(c.body, INK, 0.5));
    p.eye([15, 32]);
  },
};
