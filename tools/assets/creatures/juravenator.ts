import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A small crouching hunter with an outsized eye and a long, banded tail. */
export const juravenator: CreatureArt = {
  palette: { body: "#5a4e44", accent: "#d8c49a", belly: "#c9b896" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [38, 40],
        [48, 39],
        [56, 35],
        [63, 29],
      ],
      6,
      1.5,
      c.body,
    );
    for (const [x, y, r] of [
      [46, 39, 2.2],
      [52, 36.5, 1.8],
      [57.5, 33, 1.4],
    ] as const) {
      p.ellipse([x, y], 1.2, r, c.belly);
    }
    taper(p, [31, 45], [27, 52], 5, 3, far);
    taper(p, [27, 52], [30, 57], 3, 2.5, far);
    p.rect(26, 57, 7, 3, far);
    p.ellipse([33, 41], 9, 6, c.body);
    p.ellipse([31, 44], 6, 2.5, c.belly);
    p.ellipse([37, 43], 5, 6, c.body);
    taper(p, [37, 47], [33, 53], 5, 3, c.body);
    taper(p, [33, 53], [35, 57], 3, 2.5, c.body);
    p.rect(31, 57, 8, 3, c.body);
    curve(
      p,
      [
        [27, 39],
        [21, 36],
        [16, 36],
      ],
      6,
      4,
      c.body,
    );
    p.line([25, 42], [22, 47], 2, c.body);
    p.line([22, 47], [19, 47], 1, c.body);
    p.polygon(
      [
        [2, 40],
        [9, 35.5],
        [15, 32],
        [20, 34],
        [20, 39],
        [14, 41],
        [5, 41.5],
      ],
      c.body,
    );
    p.line([5, 40.5], [14, 40], 1, c.belly);
    p.ellipse([14, 36], 3.2, 3, c.accent);
    p.eye([14, 36]);
  },
};
