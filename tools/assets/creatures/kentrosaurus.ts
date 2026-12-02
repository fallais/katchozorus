import { INK } from "../palette";
import type { Point } from "../painter";
import { mix, type Rgba } from "../pixelImage";
import { curve } from "./parts";
import type { CreatureArt } from "./painter";

const TAIL_SPIKES: readonly (readonly [base: Point, tip: Point])[] = [
  [
    [36, 33],
    [37, 19],
  ],
  [
    [43, 35],
    [47, 21],
  ],
  [
    [50, 37],
    [56, 26],
  ],
  [
    [56, 37],
    [62, 30],
  ],
];

export const kentrosaurus: CreatureArt = {
  palette: { body: "#7d8a4e", accent: "#ddcd9c", belly: "#b8bc8c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const farSpike = mix(c.accent, INK, 0.25);
    const spike = (base: Point, tip: Point, color: Rgba, dx: number) =>
      p.polygon(
        [
          [base[0] - 2 + dx, base[1] + 1],
          [Math.min(tip[0] + dx, 62), tip[1]],
          [base[0] + 2 + dx, base[1] + 1],
        ],
        color,
      );
    for (const [base, tip] of TAIL_SPIKES) spike(base, tip, farSpike, 3);
    p.rect(21, 47, 5, 13, far);
    p.rect(40, 45, 6, 15, far);
    curve(
      p,
      [
        [40, 40],
        [50, 40],
        [57, 38],
        [62, 36],
      ],
      9,
      3,
      c.body,
    );
    for (const [x, y, h] of [
      [17, 36, 5],
      [22, 33, 6],
      [28, 31, 7],
    ] as const) {
      p.polygon(
        [
          [x - 3, y + 1],
          [x - 1, y - h + 1],
          [x + 1, y - h],
          [x + 3, y + 1],
        ],
        c.accent,
      );
    }
    for (const [base, tip] of TAIL_SPIKES) spike(base, tip, c.accent, 0);
    p.ellipse([31, 41], 14, 10, c.body);
    p.ellipse([30, 46], 10, 3, c.belly);
    p.rect(16, 46, 5, 14, c.body);
    p.rect(34, 45, 6, 15, c.body);
    p.polygon(
      [
        [37, 42],
        [53, 49],
        [37, 46],
      ],
      c.accent,
    );
    p.polygon(
      [
        [9, 46],
        [18, 38],
        [21, 45],
        [12, 51],
      ],
      c.body,
    );
    p.ellipse([8, 49], 5, 4, c.body);
    p.eye([7, 48]);
  },
};
