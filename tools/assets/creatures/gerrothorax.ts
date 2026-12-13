import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

/** Feathery gills it keeps all its life, fanning back from behind the head. */
const GILLS: readonly (readonly [
  from: readonly [number, number],
  to: readonly [number, number],
])[] = [
  [
    [22, 50],
    [24, 42],
  ],
  [
    [23, 51],
    [29, 44],
  ],
  [
    [24, 52],
    [32, 48],
  ],
];

export const gerrothorax: CreatureArt = {
  palette: { body: "#7a7258", accent: "#c0625a", belly: "#d2c79e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const frill = mix(c.accent, INK, 0.15);
    p.polygon(
      [
        [44, 52],
        [54, 54],
        [55, 56],
        [44, 57],
      ],
      c.body,
    );
    p.line([39, 54], [42, 58], 3.5, far);
    p.rect(40, 57, 5, 3, far);
    p.line([24, 54], [22, 58], 3.5, far);
    p.rect(18, 57, 5, 3, far);
    p.ellipse([34, 53], 13, 5.5, c.body);
    p.ellipse([34, 57], 10, 1.5, c.belly);
    for (let x = 27; x <= 43; x += 4) {
      p.line([x, 49], [x + 1.5, 51], 1, mix(c.body, INK, 0.35));
    }
    p.line([42, 55], [45, 58], 4.5, c.body);
    p.rect(43, 57, 6, 3, c.body);
    p.line([28, 55], [26, 58], 4.5, c.body);
    p.rect(22, 57, 6, 3, c.body);
    for (const [from, to] of GILLS) {
      p.line(from, to, 1.5, c.accent);
      for (let i = 1; i <= 3; i += 1) {
        const t = i / 4;
        const x = from[0] + (to[0] - from[0]) * t;
        const y = from[1] + (to[1] - from[1]) * t;
        p.line([x, y], [x + 2, y + 0.5], 1, frill);
      }
    }
    p.polygon(
      [
        [1, 55],
        [2, 51],
        [8, 48],
        [19, 47],
        [25, 51],
        [24, 57],
        [2, 57],
      ],
      c.body,
    );
    p.line([2, 55], [22, 55], 1, mix(c.body, INK, 0.45));
    p.ellipse([12, 48], 2.2, 1.6, c.body);
    p.eye([12, 48]);
  },
};
