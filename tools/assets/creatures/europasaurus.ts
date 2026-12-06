import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

/** A long-neck shrunk to the size of a hut: stocky body, short stout neck and a big arched snout. */
export const europasaurus: CreatureArt = {
  palette: { body: "#a08a5a", accent: "#6e5a36", belly: "#dccfa4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [48, 42],
        [55, 45],
        [61, 50],
      ],
      8,
      2,
      c.body,
    );
    pillarLeg(p, 26, 44, 6, far);
    pillarLeg(p, 45, 46, 6, far);
    p.polygon(
      [
        [16, 36],
        [26, 31],
        [40, 34],
        [51, 40],
        [49, 50],
        [30, 52],
        [17, 48],
      ],
      c.body,
    );
    p.ellipse([31, 48], 12, 3, c.belly);
    for (const [x, y] of [
      [27, 32],
      [34, 33],
      [41, 36],
    ] as const) {
      p.line([x, y], [x - 1, y + 5], 2, c.accent);
    }
    pillarLeg(p, 17, 44, 7, c.body);
    pillarLeg(p, 38, 47, 7, c.body);
    p.polygon(
      [
        [14, 42],
        [12, 22],
        [19, 19],
        [23, 26],
        [28, 34],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 22],
        [7, 17],
        [14, 15],
        [21, 18],
        [21, 23],
        [15, 25],
        [6, 25],
      ],
      c.body,
    );
    p.ellipse([12, 15], 4.5, 3, c.accent);
    p.line([5, 23], [13, 23], 1, mix(c.body, INK, 0.35));
    p.eye([14, 19]);
  },
};
