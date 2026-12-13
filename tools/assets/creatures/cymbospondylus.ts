import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const cymbospondylus: CreatureArt = {
  palette: { body: "#4f6466", accent: "#2f3d40", belly: "#cfd6c8" },
  draw: (p, c) => {
    p.polygon(
      [
        [16, 46],
        [20, 46],
        [25, 53],
        [22, 54],
      ],
      c.accent,
    );
    p.polygon(
      [
        [56, 47],
        [63, 43],
        [62, 48],
        [57, 50],
      ],
      c.body,
    );
    curve(
      p,
      [
        [34, 43],
        [44, 45],
        [52, 47],
        [58, 48],
      ],
      9,
      2.5,
      c.body,
    );
    p.ellipse([25, 42], 13, 5.5, c.body);
    p.ellipse([24, 46], 10, 1.8, c.belly);
    p.polygon(
      [
        [1, 42],
        [12, 38],
        [14, 45],
        [2, 43],
      ],
      c.body,
    );
    p.line([2, 42], [12, 43], 1, mix(c.body, INK, 0.5));
    for (const x of [4, 7, 10]) {
      p.polygon(
        [
          [x, 43],
          [x + 0.8, 44.5],
          [x + 1.6, 43],
        ],
        c.belly,
      );
    }
    p.polygon(
      [
        [19, 46],
        [24, 46],
        [30, 54],
        [27, 55],
      ],
      c.body,
    );
    p.polygon(
      [
        [36, 46],
        [39, 46],
        [43, 51],
        [41, 52],
      ],
      c.body,
    );
    p.eye([14, 40]);
  },
};
