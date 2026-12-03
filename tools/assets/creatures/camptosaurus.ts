import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const camptosaurus: CreatureArt = {
  palette: { body: "#9a8058", accent: "#5a4630", belly: "#e2d0a8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const beak = mix(c.belly, INK, 0.35);
    curve(
      p,
      [
        [44, 28],
        [54, 30],
        [59, 35],
        [62, 41],
      ],
      13,
      2,
      c.body,
    );
    for (const [x, y] of [
      [53, 27],
      [58, 31],
    ] as const) {
      p.line([x, y], [x - 1, y + 3], 2, c.accent);
    }
    p.ellipse([47, 35], 6, 9, far);
    taper(p, [47, 41], [50, 51], 6, 4, far);
    taper(p, [50, 51], [48, 58], 4, 3.5, far);
    p.rect(44, 57, 8, 3, far);
    taper(p, [23, 38], [21, 45], 4, 3, far);
    taper(p, [21, 45], [20, 49], 3, 2.5, far);
    p.ellipse([19, 50], 2.5, 1.5, far);
    p.polygon(
      [
        [15, 35],
        [22, 30],
        [32, 25],
        [42, 22],
        [50, 25],
        [51, 35],
        [45, 43],
        [32, 44],
        [22, 42],
        [17, 40],
      ],
      c.body,
    );
    p.polygon(
      [
        [19, 40],
        [24, 42.5],
        [37, 43.5],
        [28, 40],
      ],
      c.belly,
    );
    for (const [x, y] of [
      [27, 29],
      [33, 26],
      [39, 24],
    ] as const) {
      p.line([x, y], [x - 1, y + 4], 2, c.accent);
    }
    p.ellipse([41, 35], 7.5, 10, c.body);
    taper(p, [41, 42], [44, 51], 7, 5, c.body);
    taper(p, [44, 51], [41, 58], 5, 4, c.body);
    p.rect(35, 57, 11, 3, c.body);
    taper(p, [20, 36], [16, 45], 5, 4, c.body);
    taper(p, [16, 45], [15, 49], 4, 3.5, c.body);
    p.ellipse([14, 50], 3, 1.8, c.body);
    p.polygon(
      [
        [10, 29],
        [15, 26],
        [23, 30],
        [24, 37],
        [15, 38],
      ],
      c.body,
    );
    p.polygon(
      [
        [0, 33],
        [2, 30],
        [7, 28],
        [12, 25],
        [17, 26],
        [18, 31],
        [13, 34],
        [6, 35],
        [1, 35],
      ],
      c.body,
    );
    p.polygon(
      [
        [0, 33],
        [2, 30],
        [4, 30],
        [4, 35],
        [1, 35],
      ],
      beak,
    );
    p.eye([13, 28]);
  },
};
