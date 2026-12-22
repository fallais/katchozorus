import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A winged queen, whose swollen abdomen outweighs the rest of her. */
export const titanomyrma: CreatureArt = {
  palette: { body: "#a3411f", accent: "#3d1a14", belly: "#e9b872" },
  draw: (p, c) => {
    const far = mix(c.accent, INK, 0.35);
    for (const [hip, knee, foot] of [
      [
        [24, 44],
        [16, 41],
        [12, 60],
      ],
      [
        [28, 45],
        [30, 37],
        [27, 60],
      ],
      [
        [31, 44],
        [42, 37],
        [50, 60],
      ],
    ] as const) {
      p.line(hip, knee, 1.8, far);
      p.line(knee, foot, 1.4, far);
    }
    p.ellipse([48, 43], 14, 10, c.body);
    p.patchColor = c.accent;
    for (const x of [41, 47, 53])
      curve(
        p,
        [
          [x, 34],
          [x + 2.5, 43],
          [x, 52],
        ],
        1.8,
        1.8,
        c.accent,
      );
    p.patchColor = c.belly;
    p.ellipse([48, 50.5], 8, 1.8, c.belly);
    p.ellipse([34, 43], 3, 3, c.accent);
    p.ellipse([26, 41], 8, 6, c.body);
    p.polygon(
      [
        [27, 37],
        [38, 19],
        [56, 13],
        [62, 18],
        [54, 27],
        [40, 34],
      ],
      mix(c.belly, c.body, 0.15),
    );
    p.line([28, 36], [59, 16], 0.9, c.accent);
    p.line([40, 27], [55, 25], 0.7, c.accent);
    p.ellipse([13, 39], 7, 6.5, c.body);
    p.polygon(
      [
        [9, 42],
        [2, 44],
        [3, 49],
        [8, 47],
        [12, 45],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [11, 34],
        [6, 26],
        [1, 29],
      ],
      1.6,
      1,
      c.accent,
    );
    curve(
      p,
      [
        [14, 33],
        [12, 24],
        [6, 22],
      ],
      1.6,
      1,
      c.accent,
    );
    for (const [hip, knee, foot] of [
      [
        [21, 45],
        [13, 48],
        [7, 60],
      ],
      [
        [26, 46],
        [23, 50],
        [20, 60],
      ],
      [
        [30, 46],
        [37, 50],
        [40, 60],
      ],
    ] as const) {
      taper(p, hip, knee, 2.6, 2, c.accent);
      taper(p, knee, foot, 2, 1.2, c.accent);
    }
    p.eye([12, 38]);
  },
};
