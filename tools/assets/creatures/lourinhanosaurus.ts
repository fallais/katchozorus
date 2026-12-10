import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A lightly built hunter with a long, low snout, banded flanks and a tail held out straight. */
export const lourinhanosaurus: CreatureArt = {
  palette: { body: "#6c6a52", accent: "#a5532e", belly: "#dccaa2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [33, 40], [31, 49], 7, 5, far);
    taper(p, [31, 49], [33, 57], 5, 3.5, far);
    p.rect(27, 56, 9, 4, far);
    curve(
      p,
      [
        [42, 34],
        [52, 31],
        [63, 27],
      ],
      11,
      1.5,
      c.body,
    );
    p.line([22, 38], [20, 42], 2.5, far);
    p.ellipse([34, 37], 12, 8, c.body);
    p.ellipse([31, 42], 8, 2.5, c.belly);
    p.patchColor = c.accent;
    for (const [x, top] of [
      [29, 30],
      [34, 29.5],
      [39, 30],
      [45, 30.5],
      [51, 29.5],
      [57, 27.5],
    ] as const) {
      p.polygon(
        [
          [x, top],
          [x + 2.5, top],
          [x + 0.5, top + 6],
          [x - 1.5, top + 5],
        ],
        c.accent,
      );
    }
    p.patchColor = null;
    p.ellipse([40, 41], 6, 8.5, c.body);
    taper(p, [39, 47], [42, 53], 7, 4.5, c.body);
    taper(p, [42, 53], [38, 57], 4.5, 3.5, c.body);
    p.rect(33, 56, 10, 4, c.body);
    taper(p, [26, 35], [18, 29], 9, 8, c.body);
    p.polygon(
      [
        [1, 29],
        [2, 26],
        [8, 24],
        [17, 23],
        [23, 24],
        [25, 28],
        [23, 32],
        [17, 33],
        [6, 33],
        [2, 32],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 30],
        [18, 30],
        [24, 29],
        [22, 32],
        [17, 33],
        [6, 33],
        [2, 32],
      ],
      c.belly,
    );
    p.line([2, 30], [19, 30], 1, mix(c.body, INK, 0.6));
    for (const x of [4, 8, 12]) {
      p.polygon(
        [
          [x, 30],
          [x + 1.5, 30],
          [x + 0.75, 31.5],
        ],
        WHITE,
      );
    }
    p.polygon(
      [
        [12, 23.5],
        [17, 22],
        [21, 23],
        [17, 24.5],
      ],
      c.accent,
    );
    taper(p, [27, 37], [23, 42], 4, 3, c.body);
    for (const [dx, dy] of [
      [-2, 1.5],
      [0, 2],
    ] as const) {
      p.line([23, 42], [23 + dx, 42 + dy], 1, mix(c.belly, INK, 0.2));
    }
    p.eye([16, 26]);
  },
};
