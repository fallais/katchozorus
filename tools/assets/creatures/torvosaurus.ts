import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const torvosaurus: CreatureArt = {
  palette: { body: "#7a5a48", accent: "#3e2a22", belly: "#d6b896" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [31, 38], [28, 48], 9, 7, far);
    taper(p, [28, 48], [29, 57], 7, 5, far);
    p.rect(22, 56, 11, 4, far);
    curve(
      p,
      [
        [42, 32],
        [52, 28],
        [63, 21],
      ],
      13,
      2,
      c.body,
    );
    p.line([23, 39], [21, 42], 3, far);
    p.ellipse([34, 36], 14, 10, c.body);
    p.ellipse([31, 42], 9, 3.5, c.belly);
    for (const [x, y] of [
      [30, 27.5],
      [36, 27],
      [42, 27],
      [48, 25.5],
      [55, 22.5],
    ] as const) {
      p.polygon(
        [
          [x, y],
          [x + 3, y],
          [x + 1, y + 5],
          [x - 1, y + 4],
        ],
        c.accent,
      );
    }
    p.ellipse([40, 40], 7.5, 10, c.body);
    taper(p, [39, 47], [37, 57], 9, 6, c.body);
    p.rect(30, 56, 13, 4, c.body);
    taper(p, [26, 34], [18, 28], 13, 11, c.body);
    p.polygon(
      [
        [0, 29],
        [1, 25],
        [5, 22],
        [16, 20],
        [24, 21],
        [27, 26],
        [26, 31],
        [20, 34],
        [6, 34],
        [1, 32],
      ],
      c.body,
    );
    p.polygon(
      [
        [1, 30],
        [20, 30],
        [26, 28],
        [24, 32],
        [19, 34],
        [6, 34],
        [1, 32],
      ],
      c.belly,
    );
    p.line([1, 30], [21, 30], 1, mix(c.body, INK, 0.6));
    for (const x of [3, 7, 11, 15]) {
      p.polygon(
        [
          [x, 30],
          [x + 2, 30],
          [x + 1, 32],
        ],
        WHITE,
      );
    }
    p.polygon(
      [
        [3, 23],
        [6, 21.5],
        [14, 20.5],
        [13, 22.5],
        [5, 24],
      ],
      c.accent,
    );
    taper(p, [27, 38], [23, 43], 5, 4, c.body);
    for (const [dx, dy] of [
      [-2, 2],
      [0, 2.5],
    ] as const) {
      p.line([23, 43], [23 + dx, 43 + dy], 1.5, mix(c.belly, INK, 0.2));
    }
    p.eye([18, 24]);
  },
};
