import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, pillarLeg, spikeRow } from "./parts";
import type { CreatureArt } from "./painter";

/** Plates from the head down to the tail, small on the neck and tallest over the hips. */
const PLATES: readonly (readonly [x: number, y: number, height: number])[] = [
  [14, 18.5, 3],
  [18, 22.5, 3.5],
  [22, 26.5, 4],
  [26, 30.5, 5],
  [30, 33.5, 6],
  [35, 33.5, 8],
  [41, 33.5, 8.5],
  [47, 35, 7],
  [52, 37, 5],
];

/** A plated creature with a neck as long as a long-neck's, raised to browse, and a spiked tail. */
export const miragaia: CreatureArt = {
  palette: { body: "#5e7656", accent: "#c27e36", belly: "#d6d0a4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.28);
    pillarLeg(p, 24, 44, 4, far);
    pillarLeg(p, 45, 44, 5, far);
    curve(
      p,
      [
        [48, 40],
        [55, 38],
        [61, 36],
      ],
      9,
      2.5,
      c.body,
    );
    curve(
      p,
      [
        [30, 39],
        [22, 33],
        [16, 26],
        [11, 21],
      ],
      9,
      4,
      c.body,
    );
    spikeRow(p, PLATES, 4.5, c.accent);
    for (const [from, to] of [
      [
        [56, 37],
        [60, 29.5],
      ],
      [
        [59, 36],
        [63, 30],
      ],
      [
        [58, 38],
        [63, 42],
      ],
    ] as const) {
      p.line(from, to, 1.5, mix(c.accent, c.belly, 0.4));
    }
    p.ellipse([38, 42], 14, 8.5, c.body);
    p.ellipse([37, 47], 11, 2.5, c.belly);
    pillarLeg(p, 28, 45, 5, c.body);
    pillarLeg(p, 41, 45, 6, c.body);
    p.ellipse([8, 20], 5, 3.5, c.body);
    p.polygon(
      [
        [1, 21],
        [4, 18],
        [7, 22],
        [4, 24],
      ],
      c.body,
    );
    p.line([2, 22.5], [7, 22], 1, mix(c.body, INK, 0.5));
    p.eye([7, 19]);
  },
};
