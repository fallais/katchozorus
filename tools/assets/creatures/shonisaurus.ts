import { curve } from "./parts";
import type { CreatureArt } from "./painter";

export const shonisaurus: CreatureArt = {
  palette: { body: "#5c6670", accent: "#323c48", belly: "#d6dad0" },
  draw: (p, c) => {
    p.polygon(
      [
        [18, 44],
        [24, 44],
        [30, 52],
        [27, 54],
      ],
      c.accent,
    );
    p.polygon(
      [
        [38, 45],
        [42, 45],
        [47, 51],
        [44, 52],
      ],
      c.accent,
    );
    p.polygon(
      [
        [52, 40],
        [60, 28],
        [62, 30],
        [58, 42],
        [62, 54],
        [59, 55],
        [52, 46],
      ],
      c.body,
    );
    curve(
      p,
      [
        [44, 40],
        [50, 42],
        [56, 43],
      ],
      11,
      4,
      c.body,
    );
    p.ellipse([30, 40], 19, 8, c.body);
    p.ellipse([28, 45], 15, 2.5, c.belly);
    p.polygon(
      [
        [2, 41],
        [13, 37],
        [15, 44],
        [3, 42],
      ],
      c.body,
    );
    p.polygon(
      [
        [21, 45],
        [27, 45],
        [34, 54],
        [30, 56],
      ],
      c.body,
    );
    p.polygon(
      [
        [41, 45],
        [45, 45],
        [51, 52],
        [48, 53],
      ],
      c.body,
    );
    p.eye([16, 38]);
  },
};
