import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import type { Point } from "../painter";

const WINGS: readonly (readonly [base: Point, tip: Point])[] = [
  [
    [17, 37],
    [8, 10],
  ],
  [
    [22, 37],
    [30, 9],
  ],
  [
    [17, 43],
    [8, 58],
  ],
  [
    [22, 43],
    [32, 58],
  ],
];

export const meganeura: CreatureArt = {
  palette: { body: "#3f7a62", accent: "#7c3a2a", belly: "#d6e6dc" },
  draw: (p, c) => {
    for (const [base, tip] of WINGS) {
      taper(p, base, tip, 4, 10, c.belly);
      p.ellipse(tip, 5, 5, c.belly);
    }
    for (const [base, tip] of WINGS) p.line(base, tip, 1, c.body);
    p.line([15, 43], [11, 50], 1, c.accent);
    p.line([19, 43], [20, 50], 1, c.accent);
    curve(
      p,
      [
        [20, 40],
        [40, 41],
        [62, 42],
      ],
      5,
      3,
      c.body,
    );
    for (let x = 28; x <= 58; x += 6) p.line([x, 39], [x, 42], 1, c.accent);
    p.ellipse([18, 40], 6, 4, c.body);
    p.ellipse([10, 40], 5, 5, c.accent);
    p.eye([9, 39]);
  },
};
