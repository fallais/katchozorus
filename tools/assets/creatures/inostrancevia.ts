import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const inostrancevia: CreatureArt = {
  palette: { body: "#6e5c4e", accent: "#f2ead6", belly: "#b99c7c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const stripe = mix(c.body, INK, 0.35);
    taper(p, [50, 39], [63, 50], 8, 2, c.body);
    taper(p, [27, 44], [25, 51], 7, 6, far);
    taper(p, [25, 51], [24, 57], 6, 5, far);
    p.rect(19, 57, 8, 3, far);
    taper(p, [46, 44], [48, 51], 8, 6, far);
    taper(p, [48, 51], [46, 57], 6, 5, far);
    p.rect(42, 57, 8, 3, far);
    p.ellipse([38, 39], 17, 9.5, c.body);
    p.ellipse([36, 45.5], 13, 3, c.belly);
    for (const x of [31, 36, 41, 46]) p.line([x, 30.5], [x - 2, 37], 1.5, stripe);
    taper(p, [48, 42], [52, 51], 10, 7, c.body);
    taper(p, [52, 51], [50, 57], 7, 6, c.body);
    p.rect(46, 57, 9, 3, c.body);
    taper(p, [27, 42], [23, 51], 9, 7, c.body);
    taper(p, [23, 51], [22, 57], 7, 6, c.body);
    p.rect(16, 57, 9, 3, c.body);
    taper(p, [29, 36], [20, 33], 12, 11, c.body);
    p.polygon(
      [
        [2, 38],
        [17, 37],
        [22, 40],
        [15, 43],
        [4, 42],
      ],
      mix(c.body, INK, 0.15),
    );
    p.polygon(
      [
        [0, 34],
        [2, 30],
        [10, 27],
        [20, 26],
        [26, 29],
        [26, 36],
        [18, 38],
        [1, 38],
      ],
      c.body,
    );
    p.line([2, 37], [18, 38], 1, mix(c.body, INK, 0.45));
    p.polygon(
      [
        [6, 37],
        [8.5, 50],
        [11, 37],
      ],
      c.accent,
    );
    p.polygon(
      [
        [2, 37],
        [3, 41],
        [4, 37],
      ],
      c.accent,
    );
    p.eye([17, 30]);
  },
};
