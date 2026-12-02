import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const troodon: CreatureArt = {
  palette: { body: "#a88a5e", accent: "#6b4f33", belly: "#e8d9b4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [50, 30],
        [62, 22],
        [61, 28],
        [62, 34],
        [56, 36],
      ],
      c.accent,
    );
    p.polygon(
      [
        [38, 34],
        [52, 29],
        [58, 28],
        [56, 33],
        [40, 42],
      ],
      c.body,
    );
    taper(p, [32, 42], [30, 50], 5, 3, far);
    taper(p, [30, 50], [32, 57], 3, 2, far);
    p.rect(27, 57, 7, 2, far);
    p.ellipse([32, 38], 10, 7, c.body);
    p.ellipse([30, 42], 6, 2.5, c.belly);
    p.ellipse([36, 42], 5, 6, c.body);
    taper(p, [36, 46], [35, 52], 5, 3, c.body);
    taper(p, [35, 52], [38, 57], 3, 2, c.body);
    p.rect(33, 57, 8, 2, c.body);
    taper(p, [27, 35], [20, 28], 8, 6, c.body);
    p.polygon(
      [
        [30, 36],
        [24, 40],
        [19, 47],
        [23, 46],
        [26, 48],
        [29, 45],
        [33, 44],
      ],
      c.accent,
    );
    p.ellipse([16, 25], 7, 5.5, c.body);
    p.polygon(
      [
        [3, 29],
        [11, 23],
        [12, 30],
      ],
      c.body,
    );
    p.ellipse([15, 24], 3.2, 2.8, c.belly);
    p.eye([15, 24]);
  },
};
