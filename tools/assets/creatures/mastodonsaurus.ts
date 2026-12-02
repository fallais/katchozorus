import { curve } from "./parts";
import type { CreatureArt } from "./painter";

export const mastodonsaurus: CreatureArt = {
  palette: { body: "#6f6a3c", accent: "#3f4a2c", belly: "#b5a874" },
  draw: (p, c) => {
    curve(
      p,
      [
        [48, 50],
        [56, 52],
        [62, 56],
      ],
      9,
      3,
      c.body,
    );
    p.line([42, 52], [46, 58], 4, c.accent);
    p.rect(44, 57, 6, 3, c.accent);
    p.line([24, 52], [20, 58], 4, c.accent);
    p.rect(16, 57, 6, 3, c.accent);
    p.ellipse([38, 51], 15, 7, c.body);
    p.ellipse([38, 55], 11, 2, c.belly);
    for (const x of [34, 40, 46]) p.ellipse([x, 46], 2, 1, c.accent);
    p.line([46, 53], [50, 58], 5, c.body);
    p.rect(47, 57, 7, 3, c.body);
    p.line([28, 54], [26, 58], 5, c.body);
    p.rect(22, 57, 7, 3, c.body);
    p.polygon(
      [
        [2, 52],
        [5, 48],
        [20, 41],
        [30, 41],
        [33, 49],
        [31, 57],
        [4, 56],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 53],
        [30, 53],
        [30, 57],
        [5, 56],
      ],
      c.belly,
    );
    p.line([3, 53], [27, 52], 1, c.accent);
    p.ellipse([23, 41], 3, 2, c.body);
    p.polygon(
      [
        [5, 49],
        [6, 45],
        [8, 48],
      ],
      c.belly,
    );
    p.eye([23, 42]);
  },
};
