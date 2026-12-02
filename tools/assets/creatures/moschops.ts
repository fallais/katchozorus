import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const moschops: CreatureArt = {
  palette: { body: "#8a5c46", accent: "#d2ad82", belly: "#d6b896" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [50, 46], [60, 52], 5, 2, c.body);
    taper(p, [24, 40], [22, 57], 6, 5, far);
    p.rect(18, 57, 8, 3, far);
    taper(p, [46, 46], [46, 57], 6, 5, far);
    p.rect(43, 57, 7, 3, far);
    p.polygon(
      [
        [14, 30],
        [24, 24],
        [38, 30],
        [52, 40],
        [52, 50],
        [36, 52],
        [18, 46],
      ],
      c.body,
    );
    p.ellipse([34, 46], 13, 3, c.belly);
    taper(p, [48, 46], [50, 57], 7, 5, c.body);
    p.rect(46, 57, 8, 3, c.body);
    taper(p, [20, 40], [16, 50], 9, 6, c.body);
    taper(p, [16, 50], [18, 57], 6, 5, c.body);
    p.rect(12, 57, 9, 3, c.body);
    p.ellipse([10, 36], 7, 7, c.body);
    p.polygon(
      [
        [3, 38],
        [8, 36],
        [10, 44],
        [5, 45],
      ],
      c.body,
    );
    p.ellipse([11, 31], 6, 4, c.accent);
    p.eye([8, 35]);
  },
};
