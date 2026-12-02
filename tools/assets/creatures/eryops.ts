import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const eryops: CreatureArt = {
  palette: { body: "#6b5a3e", accent: "#3f4a30", belly: "#c2ae7c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [44, 48], [62, 54], 9, 2, c.body);
    taper(p, [24, 48], [28, 57], 5, 4, far);
    p.rect(25, 57, 7, 3, far);
    taper(p, [44, 49], [48, 57], 5, 4, far);
    p.rect(45, 57, 7, 3, far);
    p.ellipse([33, 48], 15, 8, c.body);
    p.ellipse([32, 53], 11, 2.5, c.belly);
    for (const [x, y] of [
      [26, 43],
      [33, 42],
      [40, 44],
      [30, 47],
      [38, 48],
    ] as const) {
      p.ellipse([x, y], 2, 1.5, c.accent);
    }
    taper(p, [42, 50], [36, 55], 6, 5, c.body);
    taper(p, [36, 55], [38, 58], 5, 4, c.body);
    p.rect(32, 57, 9, 3, c.body);
    taper(p, [22, 50], [16, 55], 6, 5, c.body);
    taper(p, [16, 55], [18, 58], 5, 4, c.body);
    p.rect(11, 57, 9, 3, c.body);
    p.polygon(
      [
        [2, 50],
        [4, 46],
        [12, 42],
        [22, 42],
        [25, 47],
        [23, 52],
        [4, 53],
      ],
      c.body,
    );
    p.line([4, 50], [19, 50], 1, mix(c.body, INK, 0.5));
    p.ellipse([15, 42], 2.5, 2, c.body);
    p.eye([15, 43]);
  },
};
