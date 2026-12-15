import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

/** Dark bands across the back, thinning towards the tail. */
const BANDS = [
  [30, 32, 2],
  [36, 31, 2.2],
  [42, 32, 2],
  [48, 35, 1.6],
  [54, 40, 1.2],
] as const;

export const mussaurus: CreatureArt = {
  palette: { body: "#8e8a5a", accent: "#4e4a30", belly: "#e2d8aa" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [46, 36],
        [55, 40],
        [63, 47],
      ],
      11,
      2,
      c.body,
    );
    p.line([40, 43], [38, 51], 6, far);
    p.line([38, 51], [39, 57], 5, far);
    p.rect(34, 57, 10, 3, far);
    p.line([26, 42], [24, 50], 4, far);
    p.line([24, 50], [25, 57], 3.5, far);
    p.rect(21, 57, 7, 3, far);
    p.ellipse([37, 38], 14, 10, c.body);
    p.ellipse([34, 44], 10, 3.5, c.belly);
    for (const [x, y, w] of BANDS) p.ellipse([x, y], w, 1.6, c.accent);
    p.ellipse([45, 42], 7, 9, c.body);
    p.line([45, 48], [43, 53], 6, c.body);
    p.line([43, 53], [45, 57], 5, c.body);
    p.rect(40, 57, 11, 3, c.body);
    curve(
      p,
      [
        [27, 35],
        [21, 29],
        [17, 22],
      ],
      9,
      6,
      c.body,
    );
    p.line([29, 42], [27, 50], 4.5, c.body);
    p.line([27, 50], [28, 57], 4, c.body);
    p.rect(24, 57, 8, 3, c.body);
    p.ellipse([16, 20], 5.5, 4.5, c.body);
    p.polygon(
      [
        [5, 21],
        [12, 17],
        [15, 23],
        [6, 24],
      ],
      c.body,
    );
    p.line([6, 23], [13, 22.5], 1, mix(c.body, INK, 0.45));
    p.eye([15, 19]);
  },
};
