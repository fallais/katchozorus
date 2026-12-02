import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

export const rhamphorhynchus: CreatureArt = {
  palette: { body: "#7a5f45", accent: "#c98b52", belly: "#e2cfa6" },
  draw: (p, c) => {
    const farMembrane = mix(c.accent, INK, 0.25);
    p.polygon(
      [
        [34, 35],
        [44, 20],
        [58, 8],
        [55, 18],
        [46, 32],
        [40, 41],
      ],
      farMembrane,
    );
    p.line([34, 35], [44, 20], 2, mix(c.body, INK, 0.25));
    p.line([44, 20], [58, 8], 2, mix(c.body, INK, 0.25));
    p.line([37, 40], [58, 47], 2, c.body);
    p.polygon(
      [
        [55, 47],
        [59, 42],
        [62, 47],
        [59, 52],
      ],
      c.accent,
    );
    p.ellipse([31, 38], 8, 5, c.body);
    p.ellipse([31, 40], 6, 2, c.belly);
    p.line([33, 42], [36, 48], 2, c.body);
    p.polygon(
      [
        [26, 36],
        [20, 24],
        [6, 12],
        [9, 22],
        [18, 34],
        [30, 42],
      ],
      c.accent,
    );
    p.line([26, 36], [20, 24], 2, c.body);
    p.line([20, 24], [6, 12], 2, c.body);
    p.line([25, 37], [19, 33], 4, c.body);
    for (const x of [6, 10, 14]) {
      p.polygon(
        [
          [x + 1, 35],
          [x - 3, 38],
          [x + 2, 36],
        ],
        c.belly,
      );
    }
    p.polygon(
      [
        [17, 29],
        [3, 33],
        [3, 35],
        [17, 36],
      ],
      c.body,
    );
    p.ellipse([19, 32], 5, 4, c.body);
    p.eye([19, 31]);
  },
};
