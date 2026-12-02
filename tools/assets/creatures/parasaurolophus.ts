import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const parasaurolophus: CreatureArt = {
  draw: (p, c) => {
    p.polygon(
      [
        [46, 34],
        [62, 30],
        [62, 34],
        [48, 46],
      ],
      c.body,
    );
    p.line([24, 46], [24, 58], 3, mix(c.body, INK, 0.25));
    p.rect(40, 44, 7, 16, c.body);
    p.ellipse([34, 40], 15, 11, c.body);
    p.ellipse([32, 46], 11, 4, c.belly);
    p.polygon(
      [
        [16, 28],
        [24, 26],
        [28, 40],
        [20, 40],
      ],
      c.body,
    );
    p.line([16, 25], [40, 12], 5, c.accent);
    p.ellipse([14, 28], 7, 4, c.body);
    p.polygon(
      [
        [3, 30],
        [9, 26],
        [9, 32],
      ],
      c.belly,
    );
    p.eye([13, 27]);
  },
};
