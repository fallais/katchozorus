import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const scelidosaurus: CreatureArt = {
  palette: { body: "#6e6447", accent: "#c2b183", belly: "#a69a72" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [44, 42],
        [52, 44],
        [62, 50],
      ],
      10,
      2,
      c.body,
    );
    for (const [x, y] of [
      [48, 40],
      [53, 42],
      [58, 45],
    ] as const) {
      p.ellipse([x, y], 1.8, 1.5, c.accent);
    }
    pillarLeg(p, 20, 46, 4, far);
    pillarLeg(p, 41, 46, 5, far);
    p.ellipse([32, 44], 15, 9, c.body);
    p.ellipse([31, 50], 11, 2.5, c.belly);
    for (const [x, y] of [
      [20, 39],
      [25, 36.5],
      [31, 35.5],
      [37, 36],
      [43, 38],
    ] as const) {
      p.polygon(
        [
          [x - 2, y + 1],
          [x, y - 2],
          [x + 2, y + 1],
        ],
        c.accent,
      );
      p.ellipse([x + 1, y + 5], 1.5, 1.2, c.accent);
    }
    pillarLeg(p, 15, 47, 4, c.body);
    pillarLeg(p, 36, 46, 6, c.body);
    p.polygon(
      [
        [3, 47],
        [6, 43],
        [12, 41],
        [20, 41],
        [19, 46],
        [12, 48],
        [4, 49],
      ],
      c.body,
    );
    p.eye([11, 44]);
  },
};
