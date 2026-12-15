import type { CreatureArt } from "./painter";
import { curve, pillarLeg } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const riojasaurus: CreatureArt = {
  palette: { body: "#9a7a5c", accent: "#5e4634", belly: "#d8c4a0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [50, 38],
        [57, 42],
        [62, 49],
        [63, 55],
      ],
      13,
      2,
      c.body,
    );
    pillarLeg(p, 24, 42, 6, far);
    pillarLeg(p, 46, 42, 7, far);
    p.ellipse([36, 39], 17, 11, c.body);
    p.ellipse([35, 46], 13, 3.5, c.belly);
    for (const [x, y] of [
      [27, 33],
      [33, 32],
      [39, 32],
      [45, 34],
      [31, 38],
      [41, 38],
    ] as const) {
      p.ellipse([x, y], 2, 1.4, c.accent);
    }
    pillarLeg(p, 41, 43, 8, c.body);
    pillarLeg(p, 20, 43, 7, c.body);
    curve(
      p,
      [
        [24, 35],
        [17, 28],
        [13, 20],
        [11, 14],
      ],
      11,
      5,
      c.body,
    );
    p.ellipse([10, 12], 5, 4, c.body);
    p.polygon(
      [
        [1, 14],
        [7, 9],
        [11, 15],
        [3, 16],
      ],
      c.body,
    );
    p.line([2, 15], [9, 14.5], 1, mix(c.body, INK, 0.45));
    p.eye([9, 11]);
  },
};
