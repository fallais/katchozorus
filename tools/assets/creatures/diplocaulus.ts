import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const diplocaulus: CreatureArt = {
  palette: { body: "#5e7d78", accent: "#34504c", belly: "#d4c99a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [44, 44],
        [54, 42],
        [62, 44],
        [62, 47],
        [54, 50],
        [44, 49],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [42, 46],
        [52, 47],
        [61, 45],
      ],
      7,
      2,
      c.body,
    );
    taper(p, [26, 48], [24, 53], 3, 2, far);
    taper(p, [42, 48], [40, 53], 3, 2, far);
    p.ellipse([34, 46], 12, 5, c.body);
    p.ellipse([33, 49], 8, 1.6, c.belly);
    taper(p, [30, 49], [32, 55], 3, 2, c.body);
    taper(p, [44, 48], [47, 54], 3, 2, c.body);
    p.polygon(
      [
        [3, 46],
        [6, 42],
        [14, 39],
        [24, 36],
        [33, 32],
        [28, 38],
        [22, 42],
        [22, 50],
        [28, 54],
        [33, 60],
        [24, 56],
        [14, 53],
        [6, 50],
      ],
      c.body,
    );
    p.ellipse([12, 46], 5, 2, c.belly);
    p.eye([10, 44]);
  },
};
