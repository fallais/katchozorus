import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const titanoboa: CreatureArt = {
  palette: { body: "#5f5e3b", accent: "#34371f", belly: "#c4b98a" },
  draw: (p, c) => {
    taper(p, [52, 56], [62, 58], 6, 2, mix(c.body, INK, 0.2));
    p.ellipse([34, 54], 22, 6, c.body);
    p.ellipse([34, 58.5], 19, 1.5, c.belly);
    p.ellipse([38, 46], 17, 5.5, c.body);
    p.ellipse([42, 38], 12, 5, c.body);
    for (const [x, y] of [
      [20, 52],
      [30, 51],
      [42, 51],
      [52, 53],
      [30, 44],
      [42, 43],
      [50, 45],
      [44, 36],
      [52, 38],
    ] as const) {
      p.ellipse([x, y], 3, 1.8, c.accent);
    }
    p.polygon(
      [
        [34, 34],
        [26, 32],
        [20, 26],
        [18, 20],
        [26, 20],
        [28, 26],
        [34, 30],
        [38, 34],
        [34, 42],
        [30, 40],
      ],
      c.body,
    );
    p.ellipse([24, 28], 2.5, 1.8, c.accent);
    p.polygon(
      [
        [2, 22],
        [6, 17],
        [16, 15],
        [25, 17],
        [26, 22],
        [16, 25],
        [6, 26],
        [2, 25],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 24],
        [16, 23],
        [24, 21],
        [16, 25],
        [6, 26],
      ],
      c.belly,
    );
    p.eye([10, 19]);
  },
};
