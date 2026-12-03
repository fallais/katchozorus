import { INK } from "../palette";
import type { Point } from "../painter";
import { mix, type Rgba } from "../pixelImage";
import { curve, pillarLeg } from "./parts";
import type { CreatureArt, CreaturePainter } from "./painter";

/** Each plate stands at its base `x, y` and leans slightly back towards the tail. */
const PLATES: readonly (readonly [x: number, y: number, height: number])[] = [
  [14, 39.5, 3.5],
  [19, 37, 5],
  [25, 35.5, 6.5],
  [31, 35, 7],
  [37, 35.5, 6.5],
  [43, 37, 5.5],
  [49, 38, 4.5],
];

const TAIL_SPIKES: readonly (readonly [base: Point, tip: Point])[] = [
  [
    [54, 36],
    [58, 27],
  ],
  [
    [58, 34],
    [63, 28],
  ],
];

function plate(p: CreaturePainter, x: number, y: number, height: number, color: Rgba): void {
  p.polygon(
    [
      [x - 2.5, y + 1],
      [x - 1, y - height * 0.5],
      [x + 0.5, y - height],
      [x + 2.5, y + 1],
    ],
    color,
  );
}

function spike(p: CreaturePainter, base: Point, tip: Point, color: Rgba): void {
  p.polygon([[base[0] - 1.5, base[1] + 1], tip, [base[0] + 1.5, base[1] + 1]], color);
}

export const huayangosaurus: CreatureArt = {
  palette: { body: "#8a7a4a", accent: "#b85a30", belly: "#dccca0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const farSpike = mix(c.accent, INK, 0.25);
    for (const [base, tip] of TAIL_SPIKES)
      spike(p, [base[0] - 2, base[1]], [tip[0] - 3, tip[1] + 1], farSpike);
    for (const [x, y, h] of PLATES) plate(p, x + 2, y + 0.5, h - 0.5, farSpike);
    pillarLeg(p, 21, 48, 4, far);
    pillarLeg(p, 41, 47, 5, far);
    curve(
      p,
      [
        [42, 42],
        [50, 39],
        [57, 36],
        [62, 34],
      ],
      10,
      3,
      c.body,
    );
    for (const [base, tip] of TAIL_SPIKES) spike(p, base, tip, c.accent);
    for (const [x, y, h] of PLATES) plate(p, x, y, h, c.accent);
    p.ellipse([31, 44], 15, 8.5, c.body);
    p.ellipse([30, 49], 11, 2.5, c.belly);
    pillarLeg(p, 16, 49, 5, c.body);
    pillarLeg(p, 36, 48, 6, c.body);
    p.polygon(
      [
        [8, 44],
        [14, 39],
        [20, 38],
        [22, 46],
        [14, 50],
      ],
      c.body,
    );
    p.polygon(
      [
        [17, 43.5],
        [37, 39.5],
        [19, 48.5],
      ],
      c.accent,
    );
    p.line([19, 45], [33, 41], 1, mix(c.accent, c.belly, 0.45));
    p.polygon(
      [
        [1, 47],
        [3, 44],
        [9, 42],
        [14, 43],
        [14, 48],
        [9, 50],
        [3, 49],
      ],
      c.body,
    );
    p.line([2, 48], [8, 48], 1, mix(c.body, INK, 0.5));
    p.eye([10, 45]);
  },
};
