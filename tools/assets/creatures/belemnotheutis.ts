import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve } from "./parts";
import type { CreatureArt } from "./painter";

/** A squid-like belemnoid gliding head first: a long tapering mantle, fins at the tip, hooked arms. */
export const belemnotheutis: CreatureArt = {
  palette: { body: "#b0806a", accent: "#6a3a40", belly: "#e8d0bc" },
  draw: (p, c) => {
    const farArm = mix(c.body, INK, 0.3);
    const hook = mix(c.belly, INK, 0.2);
    for (const path of [
      [
        [20, 42],
        [12, 44],
        [5, 50],
      ],
      [
        [20, 44],
        [14, 50],
        [12, 57],
      ],
    ] as const) {
      curve(p, path, 3, 1.2, farArm);
    }
    p.polygon(
      [
        [50, 34],
        [60, 28],
        [63, 36],
        [60, 44],
        [50, 40],
      ],
      c.accent,
    );
    p.polygon(
      [
        [24, 33],
        [38, 30],
        [54, 33],
        [62, 37],
        [54, 41],
        [38, 46],
        [24, 45],
      ],
      c.body,
    );
    p.ellipse([40, 43], 13, 2, c.belly);
    const spot = mix(c.accent, c.body, 0.3);
    for (const [x, y] of [
      [30, 35],
      [37, 34],
      [44, 35],
      [51, 36],
      [34, 39],
      [41, 39],
    ] as const) {
      p.ellipse([x, y], 1.3, 1, spot);
    }
    p.ellipse([22, 39], 6, 6, mix(c.body, c.belly, 0.25));
    for (const path of [
      [
        [18, 37],
        [9, 34],
        [2, 36],
      ],
      [
        [17, 41],
        [8, 42],
        [3, 46],
      ],
      [
        [18, 44],
        [12, 49],
        [8, 55],
      ],
    ] as const) {
      curve(p, path, 3.5, 1.4, c.body);
      const [x, y] = path[2];
      p.line([x, y], [x + 1.5, y + 1.5], 1, hook);
    }
    p.eye([22, 37]);
  },
};
