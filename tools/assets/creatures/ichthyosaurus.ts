import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const ichthyosaurus: CreatureArt = {
  palette: { body: "#5f7f9e", accent: "#3a5470", belly: "#dfe6ec" },
  draw: (p, c) => {
    p.polygon(
      [
        [32, 35],
        [40, 25],
        [44, 34],
      ],
      c.accent,
    );
    p.polygon(
      [
        [52, 41],
        [61, 27],
        [62, 30],
        [57, 41],
        [62, 53],
        [60, 55],
      ],
      c.accent,
    );
    taper(p, [42, 40], [56, 41], 10, 4, c.body);
    p.ellipse([30, 40], 15, 7, c.body);
    p.polygon(
      [
        [16, 43],
        [30, 46],
        [44, 43],
        [40, 46],
        [30, 47],
        [18, 45],
      ],
      c.belly,
    );
    p.polygon(
      [
        [2, 40],
        [10, 37],
        [17, 36],
        [17, 44],
        [10, 42],
        [2, 41],
      ],
      c.body,
    );
    p.polygon(
      [
        [21, 44],
        [28, 45],
        [22, 50],
        [15, 53],
        [14, 51],
      ],
      c.accent,
    );
    p.polygon(
      [
        [38, 45],
        [42, 45],
        [46, 49],
        [43, 50],
      ],
      c.accent,
    );
    p.eye([16, 38]);
  },
};
