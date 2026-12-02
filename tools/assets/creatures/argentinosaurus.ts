import { INK } from "../palette";
import { mix } from "../pixelImage";
import { pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const argentinosaurus: CreatureArt = {
  palette: { body: "#998672", accent: "#6c5b4a", belly: "#d6c8aa" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    pillarLeg(p, 25, 42, 7, far);
    pillarLeg(p, 45, 42, 7, far);
    p.polygon(
      [
        [44, 26],
        [54, 29],
        [60, 34],
        [62, 40],
        [56, 39],
        [46, 42],
      ],
      c.body,
    );
    p.polygon(
      [
        [20, 30],
        [14, 23],
        [9, 16],
        [6, 11],
        [12, 9],
        [17, 15],
        [24, 22],
        [32, 26],
        [26, 40],
      ],
      c.body,
    );
    p.ellipse([34, 35], 19, 11, c.body);
    p.ellipse([33, 42], 14, 3, c.belly);
    for (const [x, y] of [
      [26, 26],
      [33, 24.5],
      [40, 24.5],
      [45, 26.5],
    ] as const) {
      p.ellipse([x, y], 2.5, 1.6, c.accent);
    }
    pillarLeg(p, 19, 42, 8, c.body);
    pillarLeg(p, 39, 42, 8, c.body);
    p.polygon(
      [
        [8, 9],
        [2, 12],
        [3, 16],
        [11, 15],
      ],
      c.body,
    );
    p.ellipse([10, 11], 4, 3.5, c.body);
    p.eye([10, 10]);
  },
};
