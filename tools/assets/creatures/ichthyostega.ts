import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const ichthyostega: CreatureArt = {
  palette: { body: "#6f7a4c", accent: "#9a6a3e", belly: "#cfc48e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [40, 44],
        [52, 39],
        [62, 43],
        [61, 47],
        [52, 51],
        [40, 50],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [40, 47],
        [50, 46],
        [61, 45],
      ],
      9,
      2,
      c.body,
    );
    taper(p, [26, 48], [30, 57], 5, 4, far);
    p.rect(27, 57, 7, 3, far);
    taper(p, [44, 48], [48, 57], 5, 4, far);
    p.rect(45, 57, 7, 3, far);
    p.ellipse([30, 46], 15, 9, c.body);
    p.ellipse([28, 51], 11, 3, c.belly);
    for (const x of [24, 29, 34]) p.line([x, 43], [x + 1, 49], 1, mix(c.body, INK, 0.35));
    taper(p, [38, 48], [42, 57], 6, 4, c.body);
    p.rect(38, 57, 9, 3, c.body);
    taper(p, [20, 46], [14, 53], 7, 5, c.body);
    taper(p, [14, 53], [16, 58], 5, 4, c.body);
    p.rect(9, 57, 10, 3, c.body);
    p.polygon(
      [
        [2, 47],
        [6, 42],
        [14, 39],
        [21, 40],
        [23, 46],
        [20, 50],
        [4, 51],
      ],
      c.body,
    );
    p.line([4, 48], [15, 48], 1, mix(c.body, INK, 0.5));
    p.eye([13, 42]);
  },
};
