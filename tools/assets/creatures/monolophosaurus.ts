import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const monolophosaurus: CreatureArt = {
  palette: { body: "#a87048", accent: "#e0b040", belly: "#ecd0a0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [41, 31],
        [51, 28],
        [63, 23],
      ],
      11,
      2,
      c.body,
    );
    taper(p, [32, 39], [30, 48], 6, 4, far);
    taper(p, [30, 48], [31, 57], 4, 3, far);
    p.rect(26, 57, 8, 3, far);
    p.line([23, 37], [20, 43], 2.5, far);
    p.ellipse([34, 34], 12, 8, c.body);
    p.ellipse([31, 38], 9, 3.5, c.belly);
    p.ellipse([39, 37], 6, 9, c.body);
    taper(p, [39, 43], [36, 50], 6, 4, c.body);
    taper(p, [36, 50], [38, 57], 4, 3.5, c.body);
    p.rect(32, 57, 10, 3, c.body);
    taper(p, [26, 32], [19, 24], 8, 6, c.body);
    p.polygon(
      [
        [3, 24],
        [7, 20],
        [13, 17],
        [18, 15.5],
        [22, 14.5],
        [21, 17],
        [21, 21],
        [4, 25],
      ],
      c.accent,
    );
    p.polygon(
      [
        [10, 19.5],
        [17, 17],
        [18, 18],
        [11, 20],
      ],
      mix(c.accent, INK, 0.45),
    );
    p.polygon(
      [
        [2, 26],
        [5, 22],
        [14, 20],
        [21, 20],
        [24, 24],
        [21, 29],
        [3, 29],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 27],
        [19, 27],
        [17, 29],
        [4, 29],
      ],
      c.belly,
    );
    p.line([25, 36], [22, 42], 2.5, c.body);
    for (const [dx, dy] of [
      [-2, 2],
      [0, 2.5],
    ] as const) {
      p.line([22, 42], [22 + dx, 42 + dy], 1.5, mix(c.belly, INK, 0.2));
    }
    p.eye([18, 23]);
  },
};
