import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const LEGS: readonly (readonly [x: number, direction: 1 | -1])[] = [
  [25, -1],
  [30, -1],
  [35, 1],
  [40, 1],
];

export const pulmonoscorpius: CreatureArt = {
  palette: { body: "#6e4f36", accent: "#c08a3a", belly: "#9c7652" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    for (const [x, d] of LEGS) {
      taper(p, [x + 2, 50], [x + 2 + d * 3, 53], 2, 2, far);
      taper(p, [x + 2 + d * 3, 53], [x + 2 + d * 5, 59], 2, 1.5, far);
    }
    taper(p, [20, 46], [14, 42], 3, 3, far);
    p.ellipse([10, 41], 4, 2.5, far);
    p.polygon(
      [
        [7, 40],
        [3, 38],
        [7, 42],
      ],
      far,
    );
    curve(
      p,
      [
        [40, 49],
        [50, 46],
        [55, 38],
        [53, 30],
        [47, 26],
        [41, 27],
      ],
      7,
      4,
      c.body,
    );
    p.ellipse([40, 28], 3, 2.5, c.accent);
    p.polygon(
      [
        [38, 27],
        [34, 32],
        [39, 30],
      ],
      c.accent,
    );
    p.ellipse([33, 50], 10, 4.5, c.body);
    for (const x of [30, 35, 40]) p.line([x, 46], [x, 53], 1, mix(c.body, INK, 0.4));
    p.ellipse([31, 52], 7, 1.5, c.belly);
    for (const [x, d] of LEGS) {
      taper(p, [x, 52], [x + d * 3, 55], 2.5, 2, c.body);
      taper(p, [x + d * 3, 55], [x + d * 4, 59], 2, 1.5, c.body);
    }
    p.ellipse([22, 50], 6, 4, c.body);
    taper(p, [20, 51], [13, 51], 3.5, 3, c.body);
    p.ellipse([9, 51], 5, 3, c.body);
    p.polygon(
      [
        [6, 49],
        [2, 49],
        [5, 51],
      ],
      c.accent,
    );
    p.polygon(
      [
        [6, 52],
        [2, 54],
        [6, 54],
      ],
      c.accent,
    );
    p.eye([20, 48]);
  },
};
