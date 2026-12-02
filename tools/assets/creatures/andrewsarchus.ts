import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const andrewsarchus: CreatureArt = {
  palette: { body: "#6e5a48", accent: "#3f332a", belly: "#b8a083" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const hoof = mix(c.accent, INK, 0.3);
    taper(p, [28, 40], [26, 57], 5, 3, far);
    p.rect(23, 57, 5, 3, hoof);
    taper(p, [50, 40], [52, 57], 5, 3, far);
    p.rect(50, 57, 5, 3, hoof);
    taper(p, [52, 34], [61, 46], 5, 2, c.body);
    p.ellipse([40, 37], 14, 7, c.body);
    p.ellipse([40, 41], 10, 2.5, c.belly);
    p.polygon(
      [
        [26, 31],
        [36, 29],
        [48, 30],
        [44, 33],
        [32, 34],
      ],
      c.accent,
    );
    taper(p, [31, 40], [31, 57], 6, 4, c.body);
    p.rect(28, 57, 6, 3, hoof);
    taper(p, [47, 40], [46, 57], 6, 4, c.body);
    p.rect(43, 57, 6, 3, hoof);
    taper(p, [32, 34], [24, 36], 10, 9, c.body);
    p.polygon(
      [
        [22, 28],
        [24, 23],
        [27, 29],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 40],
        [12, 41],
        [26, 39],
        [28, 43],
        [18, 45],
        [6, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 37],
        [6, 34],
        [16, 31],
        [24, 28],
        [29, 31],
        [29, 39],
        [16, 39],
        [4, 40],
      ],
      c.body,
    );
    p.line([3, 39.5], [26, 39.5], 1, mix(c.body, INK, 0.6));
    for (const [x, h] of [
      [5, 5],
      [11, 3],
    ] as const) {
      p.polygon(
        [
          [x, 39],
          [x + 1.5, 39 + h],
          [x + 3, 39],
        ],
        WHITE,
      );
    }
    p.eye([21, 32]);
  },
};
