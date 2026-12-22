import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const leaellynasaura: CreatureArt = {
  palette: { body: "#7f8a86", accent: "#3f4c55", belly: "#dfe2d8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.28);
    curve(
      p,
      [
        [32, 40],
        [44, 37],
        [53, 29],
        [55, 18],
        [49, 10],
        [42, 11],
      ],
      9,
      2,
      c.body,
    );
    p.patchColor = c.accent;
    for (const [x, y] of [
      [44, 37],
      [51, 32],
      [54.5, 24],
      [54, 16],
      [48, 10],
    ] as const) {
      p.ellipse([x, y], 1.6, 1.6, c.accent);
    }
    p.patchColor = c.belly;
    taper(p, [31, 44], [34, 51], 5, 3, far);
    taper(p, [34, 51], [32, 58], 3, 2.5, far);
    p.rect(28, 57, 7, 3, far);
    p.ellipse([25, 41], 11, 8, c.body);
    p.ellipse([22, 45], 8, 3, c.belly);
    p.ellipse([30, 43], 6, 7, c.body);
    taper(p, [29, 47], [32, 53], 5, 3.5, c.body);
    taper(p, [32, 53], [28, 58], 3.5, 3, c.body);
    p.rect(22, 57, 9, 3, c.body);
    taper(p, [18, 43], [14, 49], 3, 2, c.body);
    taper(p, [19, 38], [14, 30], 8, 7, c.body);
    p.ellipse([13, 27], 7.5, 6.5, c.body);
    p.polygon(
      [
        [8, 25],
        [2, 29],
        [3, 32],
        [10, 33],
      ],
      c.body,
    );
    p.polygon(
      [
        [3.5, 28],
        [1.5, 30],
        [3, 32.5],
        [6, 31.5],
      ],
      c.accent,
    );
    p.ellipse([12, 26], 3.6, 3.4, c.belly);
    p.eye([12, 26]);
  },
};
