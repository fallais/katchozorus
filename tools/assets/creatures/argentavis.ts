import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const argentavis: CreatureArt = {
  palette: { body: "#3b3431", accent: "#b9483a", belly: "#e9e1d2" },
  draw: (p, c) => {
    const farWing = mix(c.body, INK, 0.35);
    const quill = mix(c.body, c.belly, 0.25);
    p.polygon(
      [
        [34, 32],
        [40, 16],
        [50, 6],
        [54, 2],
        [55, 8],
        [60, 6],
        [59, 13],
        [63, 14],
        [58, 21],
        [50, 29],
        [40, 36],
      ],
      farWing,
    );
    p.polygon(
      [
        [42, 38],
        [60, 42],
        [62, 47],
        [56, 50],
        [42, 46],
      ],
      mix(c.body, INK, 0.2),
    );
    p.line([34, 46], [36, 56], 3, mix(c.belly, INK, 0.35));
    p.rect(31, 57, 9, 3, mix(c.belly, INK, 0.35));
    p.ellipse([32, 39], 13, 9, c.body);
    p.ellipse([27, 43], 7, 4, c.belly);
    p.line([28, 46], [28, 56], 3.4, c.belly);
    p.polygon(
      [
        [20, 58],
        [26, 55],
        [32, 57],
        [33, 60],
        [20, 60],
      ],
      c.belly,
    );
    p.polygon(
      [
        [24, 36],
        [20, 22],
        [10, 13],
        [2, 11],
        [5, 6],
        [2, 1],
        [10, 3],
        [16, 1],
        [18, 5],
        [26, 10],
        [34, 20],
        [41, 33],
        [38, 42],
      ],
      c.body,
    );
    for (const [from, to] of [
      [
        [24, 26],
        [6, 7],
      ],
      [
        [28, 27],
        [11, 5],
      ],
      [
        [32, 29],
        [18, 7],
      ],
    ] as const) {
      p.line(from, to, 1, quill);
    }
    p.ellipse([20, 35], 6, 5, c.belly);
    taper(p, [20, 35], [13, 30], 6, 5, c.accent);
    p.ellipse([12, 28], 5.5, 4.6, c.accent);
    p.polygon(
      [
        [9, 25],
        [2, 27],
        [0, 31],
        [2, 35],
        [4, 31.5],
        [10, 32],
      ],
      c.belly,
    );
    p.eye([12, 27]);
  },
};
