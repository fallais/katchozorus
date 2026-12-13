import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const mixosaurus: CreatureArt = {
  palette: { body: "#4a6f8a", accent: "#2b4256", belly: "#dfe4d8" },
  draw: (p, c) => {
    p.polygon(
      [
        [24, 48],
        [28, 48],
        [32, 54],
        [29, 55],
      ],
      c.accent,
    );
    p.polygon(
      [
        [48, 46],
        [56, 38],
        [58, 40],
        [54, 47],
        [58, 54],
        [55, 55],
        [48, 49],
      ],
      c.body,
    );
    curve(
      p,
      [
        [40, 46],
        [45, 47],
        [50, 47],
      ],
      8,
      3,
      c.body,
    );
    p.ellipse([32, 45], 12, 5.5, c.body);
    p.ellipse([31, 49], 9, 1.8, c.belly);
    p.polygon(
      [
        [30, 40],
        [36, 33],
        [38, 34],
        [38, 41],
      ],
      c.body,
    );
    for (const [x, y] of [
      [28, 43],
      [34, 42],
      [39, 44],
    ] as const) {
      p.ellipse([x, y], 1.2, 0.9, mix(c.body, INK, 0.35));
    }
    p.polygon(
      [
        [6, 46],
        [19, 43],
        [21, 48],
        [7, 47],
      ],
      c.body,
    );
    p.polygon(
      [
        [27, 49],
        [31, 49],
        [36, 55],
        [33, 56],
      ],
      c.body,
    );
    p.eye([22, 44]);
  },
};
