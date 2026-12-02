import type { CreatureArt } from "./painter";

export const ankylosaurus: CreatureArt = {
  draw: (p, c) => {
    p.line([50, 46], [57, 42], 3, c.body);
    p.ellipse([58, 41], 4, 3, c.accent);
    for (const [x, y, w, h] of [
      [14, 50, 5, 10],
      [20, 51, 4, 9],
      [38, 51, 4, 9],
      [44, 50, 5, 10],
    ] as const) {
      p.rect(x, y, w, h, c.body);
    }
    p.polygon(
      [
        [12, 44],
        [5, 41],
        [12, 48],
      ],
      c.accent,
    );
    p.polygon(
      [
        [50, 44],
        [57, 47],
        [50, 49],
      ],
      c.accent,
    );
    p.ellipse([31, 46], 20, 10, c.body);
    for (const x of [16, 23, 30, 37, 44]) p.ellipse([x, 39], 3, 2, c.accent);
    p.ellipse([9, 50], 6, 4, c.body);
    p.eye([7, 49]);
  },
};
