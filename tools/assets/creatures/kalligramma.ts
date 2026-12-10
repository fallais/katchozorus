import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import { curve } from "./parts";
import type { CreatureArt } from "./painter";

/** Each wing's outline, then where its eyespot sits and how big it is. */
const WINGS: readonly (readonly [outline: readonly Point[], eyespot: Point, radius: number])[] = [
  [
    [
      [30, 40],
      [40, 30],
      [52, 30],
      [60, 38],
      [58, 46],
      [44, 46],
    ],
    [50, 38],
    3.5,
  ],
  [
    [
      [26, 38],
      [24, 22],
      [30, 8],
      [42, 4],
      [50, 10],
      [48, 24],
      [36, 36],
    ],
    [40, 15],
    5,
  ],
];

/** A lacewing with butterfly-like wings: two broad pairs raised over its back, each with an eyespot. */
export const kalligramma: CreatureArt = {
  palette: { body: "#5a3e34", accent: "#e8b84a", belly: "#c8a070" },
  draw: (p, c) => {
    const vein = mix(c.belly, INK, 0.3);
    const margin = mix(c.belly, c.body, 0.55);
    const leg = mix(c.body, INK, 0.2);
    for (const [from, to] of [
      [
        [26, 44],
        [20, 51],
      ],
      [
        [30, 44],
        [29, 52],
      ],
      [
        [34, 44],
        [37, 51],
      ],
    ] as const) {
      p.line(from, to, 1, leg);
    }
    for (const [outline, eyespot, radius] of WINGS) {
      const [base] = outline;
      if (base === undefined) continue;
      p.patchColor = null;
      p.polygon(outline, margin);
      p.patchColor = c.belly;
      p.polygon(
        outline.map(([x, y]) => [base[0] + (x - base[0]) * 0.84, base[1] + (y - base[1]) * 0.84]),
        c.belly,
      );
      p.patchColor = vein;
      for (const point of outline.slice(2, -1)) p.line(base, point, 1, vein);
      p.patchColor = c.accent;
      p.ellipse(eyespot, radius, radius, c.accent);
      p.patchColor = INK;
      p.ellipse(eyespot, radius * 0.6, radius * 0.6, INK);
      p.patchColor = WHITE;
      p.ellipse([eyespot[0] - radius * 0.2, eyespot[1] - radius * 0.2], 0.8, 0.8, WHITE);
    }
    p.patchColor = null;
    curve(
      p,
      [
        [26, 41],
        [40, 42],
        [52, 46],
      ],
      6,
      3,
      c.body,
    );
    for (let x = 32; x <= 48; x += 4) p.line([x, 40], [x, 44], 1, mix(c.body, c.accent, 0.35));
    p.ellipse([25, 40], 5, 4.5, c.body);
    p.ellipse([18, 40], 4, 4, c.body);
    curve(
      p,
      [
        [16, 43],
        [12, 48],
        [14, 52],
        [17, 50],
      ],
      1.6,
      1,
      mix(c.body, c.accent, 0.6),
    );
    p.line([17, 37], [8, 26], 1, leg);
    p.line([19, 37], [14, 24], 1, leg);
    p.eye([17, 39]);
  },
};
