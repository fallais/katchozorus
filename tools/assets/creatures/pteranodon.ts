import type { CreatureArt } from "./painter";

export const pteranodon: CreatureArt = {
  draw: (p, c) => {
    p.polygon(
      [
        [30, 34],
        [2, 22],
        [4, 30],
        [26, 44],
      ],
      c.belly,
    );
    p.polygon(
      [
        [34, 34],
        [62, 22],
        [60, 30],
        [38, 44],
      ],
      c.belly,
    );
    p.line([30, 34], [2, 22], 2, c.body);
    p.line([34, 34], [62, 22], 2, c.body);
    p.line([30, 46], [28, 54], 2, c.body);
    p.line([34, 46], [36, 54], 2, c.body);
    p.ellipse([32, 38], 5, 9, c.body);
    p.polygon(
      [
        [33, 24],
        [50, 14],
        [36, 28],
      ],
      c.accent,
    );
    p.polygon(
      [
        [26, 25],
        [6, 30],
        [27, 29],
      ],
      c.accent,
    );
    p.ellipse([30, 26], 5, 4, c.body);
    p.eye([30, 25]);
  },
};
