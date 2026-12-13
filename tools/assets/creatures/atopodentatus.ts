import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const atopodentatus: CreatureArt = {
  palette: { body: "#5a7484", accent: "#e8e0c8", belly: "#c4cfc4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [44, 46],
        [52, 50],
        [58, 54],
        [63, 55],
      ],
      9,
      2,
      c.body,
    );
    taper(p, [24, 48], [19, 56], 5, 3, far);
    taper(p, [42, 48], [47, 56], 5, 3, far);
    p.ellipse([33, 46], 13, 6, c.body);
    p.ellipse([32, 50], 10, 2, c.belly);
    taper(p, [27, 50], [21, 58], 6, 3, c.body);
    taper(p, [41, 50], [48, 58], 6, 3, c.body);
    curve(
      p,
      [
        [22, 44],
        [16, 41],
        [11, 40],
      ],
      8,
      6,
      c.body,
    );
    p.polygon(
      [
        [3, 34],
        [7, 34],
        [9, 37],
        [12, 37],
        [13, 44],
        [9, 45],
        [7, 48],
        [3, 48],
      ],
      c.body,
    );
    p.rect(3, 41, 4, 7, mix(c.body, INK, 0.3));
    for (let y = 35; y <= 47; y += 2) p.rect(1, y, 2, 1, c.accent);
    p.eye([9, 39]);
  },
};
