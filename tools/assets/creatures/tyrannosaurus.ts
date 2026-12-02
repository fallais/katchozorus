import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const tyrannosaurus: CreatureArt = {
  palette: { body: "#5e4c3c", accent: "#9c3d27", belly: "#c8ad85" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [30, 38], [27, 48], 9, 6, far);
    taper(p, [27, 48], [29, 57], 6, 5, far);
    p.rect(22, 56, 11, 4, far);
    curve(
      p,
      [
        [42, 32],
        [52, 30],
        [62, 26],
      ],
      14,
      3,
      c.body,
    );
    p.ellipse([33, 34], 14, 11, c.body);
    p.ellipse([29, 40], 10, 4, c.belly);
    p.ellipse([39, 39], 8, 11, c.body);
    taper(p, [38, 46], [36, 57], 8, 6, c.body);
    p.rect(30, 56, 12, 4, c.body);
    taper(p, [26, 32], [18, 24], 13, 11, c.body);
    p.line([23, 37], [20, 41], 2, c.body);
    p.line([20, 41], [18, 41], 1, c.body);
    p.polygon(
      [
        [3, 24],
        [3, 17],
        [8, 13],
        [20, 11],
        [26, 15],
        [26, 24],
        [20, 29],
        [8, 29],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 24],
        [20, 25],
        [25, 22],
        [24, 27],
        [18, 30],
        [8, 29],
      ],
      c.belly,
    );
    p.line([4, 24], [21, 24], 1, mix(c.body, INK, 0.6));
    for (const x of [7, 11, 15, 19]) {
      p.polygon(
        [
          [x, 24],
          [x + 2, 24],
          [x + 1, 26],
        ],
        WHITE,
      );
    }
    p.polygon(
      [
        [13, 14],
        [21, 12],
        [20, 15],
      ],
      mix(c.body, INK, 0.35),
    );
    p.eye([17, 16]);
  },
};
