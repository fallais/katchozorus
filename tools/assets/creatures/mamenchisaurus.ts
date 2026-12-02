import { INK } from "../palette";
import { mix } from "../pixelImage";
import { pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const mamenchisaurus: CreatureArt = {
  palette: { body: "#8a8466", accent: "#5f6648", belly: "#c9c3a1" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    pillarLeg(p, 35, 46, 5, far);
    pillarLeg(p, 49, 46, 5, far);
    p.polygon(
      [
        [48, 37],
        [56, 40],
        [61, 45],
        [62, 50],
        [58, 48],
        [52, 47],
        [46, 49],
      ],
      c.body,
    );
    p.polygon(
      [
        [30, 39],
        [22, 29],
        [15, 19],
        [10, 11],
        [8, 5],
        [14, 7],
        [20, 14],
        [27, 22],
        [35, 30],
        [44, 37],
        [38, 47],
      ],
      c.body,
    );
    p.ellipse([42, 43], 13, 10, c.body);
    p.ellipse([41, 48], 9, 3, c.belly);
    p.polygon(
      [
        [36, 36],
        [44, 33],
        [52, 37],
        [44, 36],
      ],
      c.accent,
    );
    pillarLeg(p, 30, 47, 6, c.body);
    pillarLeg(p, 45, 47, 6, c.body);
    p.polygon(
      [
        [9, 5],
        [2, 8],
        [3, 11],
        [11, 10],
      ],
      c.body,
    );
    p.ellipse([10, 7], 3.5, 3, c.body);
    p.eye([10, 6]);
  },
};
