import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

export const mosasaurus: CreatureArt = {
  palette: { body: "#3f5a6b", accent: "#25394a", belly: "#d5dacb" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [20, 42],
        [25, 42],
        [33, 49],
        [29, 51],
      ],
      far,
    );
    p.polygon(
      [
        [40, 42],
        [44, 42],
        [50, 48],
        [47, 50],
      ],
      far,
    );
    p.polygon(
      [
        [52, 40],
        [60, 30],
        [62, 31],
        [58, 41],
        [62, 54],
        [59, 54],
        [52, 44],
      ],
      c.accent,
    );
    p.polygon(
      [
        [18, 35],
        [28, 33],
        [40, 35],
        [50, 38],
        [56, 40],
        [56, 42],
        [46, 43],
        [34, 45],
        [22, 45],
        [18, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [16, 43],
        [26, 44],
        [36, 44],
        [46, 42],
        [54, 42],
        [46, 44],
        [34, 46],
        [22, 46],
      ],
      c.belly,
    );
    p.polygon(
      [
        [22, 44],
        [27, 44],
        [37, 52],
        [32, 54],
      ],
      c.body,
    );
    p.polygon(
      [
        [42, 43],
        [46, 43],
        [53, 50],
        [49, 51],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 41],
        [20, 40],
        [20, 44],
        [5, 45],
      ],
      mix(c.accent, INK, 0.6),
    );
    p.polygon(
      [
        [3, 44],
        [10, 44],
        [22, 42],
        [23, 46],
        [12, 47],
        [4, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [5, 46],
        [12, 46],
        [22, 45],
        [12, 47],
      ],
      c.belly,
    );
    p.polygon(
      [
        [2, 40],
        [5, 37],
        [13, 35],
        [18, 33],
        [23, 35],
        [23, 42],
        [10, 41],
        [3, 42],
      ],
      c.body,
    );
    for (const x of [5, 9, 13]) {
      p.polygon(
        [
          [x, 41.5],
          [x + 1.2, 44],
          [x + 2.4, 41.5],
        ],
        WHITE,
      );
    }
    p.eye([16, 36]);
  },
};
