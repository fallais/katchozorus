import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { taper } from "./parts";

export const smilodon: CreatureArt = {
  palette: { body: "#c39a5e", accent: "#7d5b34", belly: "#efdcb4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [22, 40], [21, 58], 8, 6, far);
    taper(p, [46, 40], [47, 58], 8, 5, far);
    p.rect(16, 57, 8, 3, far);
    p.rect(44, 57, 6, 3, far);
    taper(p, [48, 36], [55, 39], 5, 4, c.accent);
    p.polygon(
      [
        [20, 32],
        [34, 31],
        [48, 35],
        [52, 41],
        [46, 47],
        [30, 49],
        [18, 46],
        [16, 38],
      ],
      c.body,
    );
    p.ellipse([33, 47], 11, 2.5, c.belly);
    for (const [x, y] of [
      [30, 36],
      [36, 38],
      [42, 37],
      [26, 40],
    ] as const) {
      p.ellipse([x, y], 1.5, 1.2, c.accent);
    }
    taper(p, [26, 40], [24, 57], 11, 8, c.body);
    p.rect(18, 56, 10, 4, c.body);
    taper(p, [48, 40], [48, 50], 10, 6, c.body);
    taper(p, [48, 50], [50, 58], 6, 5, c.body);
    p.rect(46, 57, 7, 3, c.body);
    p.ellipse([15, 32], 9, 7, c.body);
    p.polygon(
      [
        [16, 26],
        [19, 22],
        [21, 27],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 31],
        [10, 29],
        [13, 39],
        [6, 39],
        [4, 36],
      ],
      c.body,
    );
    p.ellipse([5, 31], 1.6, 1.2, mix(c.accent, INK, 0.5));
    p.polygon(
      [
        [7, 36],
        [10, 36],
        [9, 47],
        [7.5, 46],
      ],
      WHITE,
    );
    p.eye([12, 30]);
  },
};
