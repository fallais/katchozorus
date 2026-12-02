import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const diplodocus: CreatureArt = {
  palette: { body: "#8c7b5a", accent: "#5f513b", belly: "#cbbb93" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [40, 38],
        [48, 39],
        [55, 42],
        [62, 47],
      ],
      9,
      1.5,
      c.body,
    );
    pillarLeg(p, 26, 44, 4, far);
    pillarLeg(p, 39, 44, 4, far);
    p.ellipse([33, 40], 12, 8, c.body);
    p.ellipse([32, 45], 9, 2.5, c.belly);
    for (const x of [26, 30, 34, 38, 42]) {
      p.ellipse([x, 33 + Math.abs(x - 36) / 4], 1.5, 1.2, c.accent);
    }
    pillarLeg(p, 21, 44, 5, c.body);
    pillarLeg(p, 35, 45, 5, c.body);
    p.polygon(
      [
        [26, 35],
        [16, 30],
        [8, 30],
        [8, 35],
        [16, 37],
        [25, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 34],
        [4, 30],
        [10, 29],
        [12, 33],
        [9, 37],
        [3, 37],
      ],
      c.body,
    );
    p.eye([8, 32]);
  },
};
