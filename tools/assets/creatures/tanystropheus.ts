import { curve } from "./parts";
import type { CreatureArt } from "./painter";

export const tanystropheus: CreatureArt = {
  palette: { body: "#6f8a5e", accent: "#3e5a46", belly: "#d4d6a8" },
  draw: (p, c) => {
    p.line([42, 54], [38, 58], 3, c.accent);
    p.rect(34, 57, 5, 3, c.accent);
    p.line([53, 54], [57, 58], 3, c.accent);
    p.rect(55, 57, 5, 3, c.accent);
    curve(
      p,
      [
        [54, 52],
        [59, 54],
        [62, 58],
      ],
      6,
      2,
      c.body,
    );
    p.ellipse([47, 52], 9, 4, c.body);
    p.ellipse([47, 54.5], 6, 1.5, c.belly);
    p.line([44, 54], [41, 58], 3.5, c.body);
    p.rect(37, 57, 6, 3, c.body);
    p.line([52, 54], [51, 58], 3.5, c.body);
    p.rect(48, 57, 6, 3, c.body);
    curve(
      p,
      [
        [40, 51],
        [26, 44],
        [12, 37],
      ],
      6,
      3.5,
      c.body,
    );
    for (const [x, y] of [
      [33, 47.5],
      [26, 44],
      [19, 40.5],
    ] as const) {
      p.ellipse([x, y], 1.5, 1, c.accent);
    }
    p.polygon(
      [
        [2, 38],
        [7, 34],
        [13, 34],
        [15, 38],
        [11, 40],
        [3, 40],
      ],
      c.body,
    );
    p.line([3, 39], [11, 39], 1, c.accent);
    p.eye([11, 36]);
  },
};
