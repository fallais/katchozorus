import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const plateosaurus: CreatureArt = {
  palette: { body: "#b3864e", accent: "#6b4a2c", belly: "#e8d6a8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [46, 35],
        [55, 38],
        [62, 44],
      ],
      10,
      2,
      c.body,
    );
    p.line([38, 42], [36, 51], 5, far);
    p.line([36, 51], [37, 57], 4, far);
    p.rect(32, 57, 9, 3, far);
    p.line([30, 40], [27, 47], 3, far);
    p.ellipse([37, 37], 13, 9, c.body);
    p.ellipse([34, 42], 9, 3, c.belly);
    for (const [x, y] of [
      [32, 31],
      [38, 30],
      [44, 32],
      [50, 37],
    ] as const) {
      p.ellipse([x, y], 2, 1.5, c.accent);
    }
    p.ellipse([44, 41], 6, 9, c.body);
    p.line([44, 47], [42, 53], 5, c.body);
    p.line([42, 53], [44, 57], 4, c.body);
    p.rect(39, 57, 10, 3, c.body);
    curve(
      p,
      [
        [28, 33],
        [22, 26],
        [18, 18],
      ],
      8,
      5,
      c.body,
    );
    p.line([30, 41], [25, 48], 3.5, c.body);
    p.polygon(
      [
        [26, 47],
        [21, 51],
        [24, 46],
      ],
      c.accent,
    );
    p.ellipse([17, 16], 5, 4, c.body);
    p.polygon(
      [
        [6, 17],
        [13, 13],
        [15, 19],
        [7, 19],
      ],
      c.body,
    );
    p.eye([16, 15]);
  },
};
