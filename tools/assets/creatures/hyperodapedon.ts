import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const hyperodapedon: CreatureArt = {
  palette: { body: "#8a8a5a", accent: "#e8dcb0", belly: "#c9c294" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [46, 46], [60, 52], 7, 2, c.body);
    taper(p, [24, 49], [22, 57], 6, 5, far);
    p.rect(18, 57, 7, 3, far);
    taper(p, [42, 49], [44, 57], 7, 5, far);
    p.rect(40, 57, 8, 3, far);
    p.ellipse([34, 46], 15, 9, c.body);
    p.ellipse([33, 52], 11, 3, c.belly);
    for (let x = 24; x <= 44; x += 5) p.rect(x, 38, 2, 2, mix(c.body, INK, 0.3));
    taper(p, [44, 48], [47, 57], 9, 7, c.body);
    p.rect(43, 57, 9, 3, c.body);
    taper(p, [22, 48], [19, 53], 7, 6, c.body);
    taper(p, [19, 53], [21, 57], 6, 5, c.body);
    p.rect(15, 57, 8, 3, c.body);
    p.polygon(
      [
        [8, 44],
        [7, 39],
        [12, 35],
        [19, 32],
        [25, 35],
        [26, 46],
        [20, 50],
        [12, 48],
      ],
      c.body,
    );
    p.polygon(
      [
        [10, 37],
        [4, 39],
        [3, 44],
        [5, 49],
        [7, 45],
        [9, 44],
      ],
      c.accent,
    );
    p.line([5, 40], [4, 46], 1, mix(c.accent, INK, 0.25));
    p.line([9, 45], [19, 48], 1, mix(c.body, INK, 0.4));
    p.eye([15, 38]);
  },
};
