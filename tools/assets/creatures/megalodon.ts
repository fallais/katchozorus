import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

export const megalodon: CreatureArt = {
  palette: { body: "#56707f", accent: "#3b5260", belly: "#d3dadb" },
  draw: (p, c) => {
    p.polygon(
      [
        [40, 47],
        [46, 55],
        [48, 48],
      ],
      mix(c.accent, INK, 0.2),
    );
    p.polygon(
      [
        [50, 38],
        [61, 24],
        [62, 27],
        [57, 40],
        [62, 52],
        [59, 53],
        [50, 44],
      ],
      c.accent,
    );
    p.polygon(
      [
        [30, 31],
        [38, 19],
        [41, 20],
        [42, 32],
      ],
      c.accent,
    );
    p.polygon(
      [
        [2, 38],
        [8, 32],
        [20, 29],
        [36, 30],
        [48, 35],
        [54, 40],
        [48, 45],
        [36, 49],
        [20, 49],
        [10, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [12, 45],
        [24, 44],
        [38, 45],
        [48, 44],
        [36, 48.5],
        [20, 48.5],
      ],
      c.belly,
    );
    p.polygon(
      [
        [4, 40],
        [15, 39],
        [17, 43],
        [10, 46],
      ],
      mix(c.body, INK, 0.65),
    );
    for (let x = 6; x <= 14; x += 2.5) {
      p.polygon(
        [
          [x, 39.6],
          [x + 0.9, 41.8],
          [x + 1.8, 39.4],
        ],
        WHITE,
      );
    }
    for (let x = 8.5; x <= 14; x += 2.5) {
      p.polygon(
        [
          [x, 44.5],
          [x + 0.9, 42.4],
          [x + 1.8, 44],
        ],
        WHITE,
      );
    }
    for (const x of [20, 22.5, 25]) p.line([x, 35], [x - 1, 41], 0.7, mix(c.body, INK, 0.4));
    p.polygon(
      [
        [26, 44],
        [36, 46],
        [30, 55],
      ],
      c.accent,
    );
    p.eye([11, 36]);
  },
};
