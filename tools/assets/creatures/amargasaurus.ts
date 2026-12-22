import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, pillarLeg, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** Paired spines run down the neck, longest in the middle, and join into a low sail over the back. */
const SPINES = [
  [13, 27, 7, 21],
  [16, 28, 14, 14],
  [19, 30, 19, 9],
  [23, 32, 25, 8],
  [27, 33, 31, 13],
  [31, 33, 36, 20],
] as const;

export const amargasaurus: CreatureArt = {
  palette: { body: "#a05a3c", accent: "#5c2b22", belly: "#e2b98c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.28);
    const farSpine = mix(c.accent, INK, 0.25);
    curve(
      p,
      [
        [42, 40],
        [51, 42],
        [57, 47],
        [63, 54],
      ],
      10,
      1.5,
      c.body,
    );
    pillarLeg(p, 27, 45, 5, far);
    pillarLeg(p, 43, 45, 5, far);
    for (const [x, y, tipX, tipY] of SPINES)
      taper(p, [x + 2, y], [tipX + 3, tipY + 2], 2, 0.8, farSpine);
    p.polygon(
      [
        [31, 33],
        [35, 25],
        [41, 25],
        [47, 31],
        [51, 38],
        [34, 38],
      ],
      c.accent,
    );
    p.ellipse([37, 41], 13, 8.5, c.body);
    p.ellipse([35, 47], 9, 2.5, c.belly);
    pillarLeg(p, 24, 45, 6, c.body);
    pillarLeg(p, 41, 45, 7, c.body);
    curve(
      p,
      [
        [29, 38],
        [21, 34],
        [14, 31],
        [8, 34],
      ],
      11,
      5,
      c.body,
    );
    for (const [x, y, tipX, tipY] of SPINES) taper(p, [x, y + 1], [tipX, tipY], 2.4, 0.8, c.accent);
    p.polygon(
      [
        [1, 38],
        [3, 33],
        [8, 30],
        [13, 32],
        [12, 37],
        [7, 40],
        [2, 41],
      ],
      c.body,
    );
    p.eye([8, 34]);
  },
};
