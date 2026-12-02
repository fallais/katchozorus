import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const megalosaurus: CreatureArt = {
  palette: { body: "#7a5a3e", accent: "#e8dcc0", belly: "#c9a982" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [40, 28],
        [62, 23],
        [62, 28],
        [46, 43],
        [40, 42],
      ],
      c.body,
    );
    taper(p, [32, 40], [30, 57], 6, 4, far);
    p.rect(25, 57, 9, 3, far);
    p.line([22, 38], [19, 44], 3, far);
    p.ellipse([34, 35], 14, 10, c.body);
    p.ellipse([31, 40], 10, 4, c.belly);
    p.ellipse([40, 39], 7, 10, c.body);
    taper(p, [40, 45], [38, 57], 6, 4, c.body);
    p.rect(32, 57, 11, 3, c.body);
    taper(p, [26, 32], [17, 25], 11, 9, c.body);
    p.polygon(
      [
        [2, 24],
        [5, 19],
        [14, 16],
        [22, 18],
        [24, 25],
        [21, 32],
        [12, 33],
        [4, 31],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 29],
        [20, 29],
        [18, 31],
        [5, 31],
      ],
      c.belly,
    );
    for (const x of [6, 9, 12, 15]) {
      p.polygon(
        [
          [x, 29],
          [x + 1, 31],
          [x + 2, 29],
        ],
        c.accent,
      );
    }
    taper(p, [26, 40], [22, 45], 4, 3, c.body);
    for (const [dx, dy] of [
      [-3, 2],
      [-1, 3],
      [1, 3],
    ] as const) {
      p.line([22, 45], [22 + dx, 45 + dy], 1.5, c.accent);
    }
    p.eye([17, 21]);
  },
};
