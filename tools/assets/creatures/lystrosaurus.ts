import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const lystrosaurus: CreatureArt = {
  palette: { body: "#a8806a", accent: "#efe4c8", belly: "#d8baa0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [47, 44], [53, 48], 4, 2, c.body);
    taper(p, [24, 48], [22, 57], 6, 5, far);
    p.rect(18, 57, 7, 3, far);
    taper(p, [42, 48], [44, 57], 6, 5, far);
    p.rect(40, 57, 7, 3, far);
    p.ellipse([34, 45], 15, 10, c.body);
    p.ellipse([33, 51], 11, 3, c.belly);
    taper(p, [44, 48], [46, 57], 8, 6, c.body);
    p.rect(42, 57, 8, 3, c.body);
    taper(p, [22, 47], [18, 52], 8, 6, c.body);
    taper(p, [18, 52], [20, 57], 6, 5, c.body);
    p.rect(14, 57, 9, 3, c.body);
    p.polygon(
      [
        [10, 47],
        [12, 55],
        [14, 47],
      ],
      c.accent,
    );
    p.polygon(
      [
        [5, 50],
        [3, 42],
        [8, 36],
        [18, 34],
        [24, 40],
        [22, 48],
        [12, 49],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 44],
        [7, 44],
        [7, 50],
        [5, 52],
      ],
      mix(c.body, INK, 0.3),
    );
    p.eye([14, 39]);
  },
};
