import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A thick eel of a beast: a huge gaping head, great eyes, a finned tail and legs shrunk to stubs. */
export const crassigyrinus: CreatureArt = {
  palette: { body: "#4f5f4c", accent: "#2f3b34", belly: "#c4bd92" },
  draw: (p, c) => {
    const fin = mix(c.body, c.belly, 0.25);
    curve(
      p,
      [
        [38, 45],
        [50, 40],
        [58, 30],
        [54, 17],
      ],
      17,
      7,
      fin,
    );
    curve(
      p,
      [
        [22, 47],
        [38, 50],
        [51, 45],
        [58, 33],
        [55, 19],
      ],
      17,
      3,
      c.body,
    );
    p.ellipse([30, 56], 13, 2.4, c.belly);
    p.patchColor = c.accent;
    for (const [x, y] of [
      [32, 45],
      [39, 46],
      [46, 43],
      [52, 37],
      [56, 29],
    ] as const)
      p.ellipse([x, y], 2.4, 1.6, c.accent);
    p.patchColor = c.belly;
    taper(p, [27, 54], [25, 59], 3.5, 2, mix(c.body, INK, 0.2));
    taper(p, [44, 52], [46, 57], 3.5, 2, mix(c.body, INK, 0.2));
    p.polygon(
      [
        [4, 53],
        [14, 52],
        [25, 48],
        [26, 55],
        [18, 60],
        [7, 59],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 45],
        [22, 44],
        [22, 53],
        [6, 54],
      ],
      mix(c.accent, INK, 0.45),
    );
    p.polygon(
      [
        [0, 42],
        [5, 34],
        [15, 30],
        [26, 34],
        [28, 45],
        [20, 48],
        [3, 47],
      ],
      c.body,
    );
    p.polygon(
      [
        [6, 56],
        [22, 54],
        [18, 60],
        [8, 59],
      ],
      c.belly,
    );
    for (const x of [3, 8, 13, 18] as const) {
      p.polygon(
        [
          [x, 46.5],
          [x + 2.4, 46.5],
          [x + 1.2, 50.5],
        ],
        WHITE,
      );
    }
    for (const x of [7, 12, 17] as const) {
      p.polygon(
        [
          [x, 53.5],
          [x + 2, 53.3],
          [x + 1, 50.5],
        ],
        WHITE,
      );
    }
    p.ellipse([13, 37], 4.2, 3.6, mix(c.body, INK, 0.35));
    p.eye([13, 37]);
  },
};
