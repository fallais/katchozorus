import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const SEGMENTS = [18, 25, 32, 39, 46] as const;

export const hallucigenia: CreatureArt = {
  palette: { body: "#d69a86", accent: "#6e4a3a", belly: "#efcdb9" },
  draw: (p, c) => {
    const farSpine = mix(c.accent, INK, 0.3);
    const farLeg = mix(c.body, INK, 0.3);
    for (const x of SEGMENTS) {
      p.polygon(
        [
          [x + 1, 40],
          [x + 4, 23],
          [x + 5, 40],
        ],
        farSpine,
      );
      p.line([x + 3, 46], [x + 4, 58], 2.5, farLeg);
    }
    curve(
      p,
      [
        [8, 48],
        [16, 44],
        [36, 43],
        [52, 42],
        [60, 34],
      ],
      7,
      9,
      c.body,
    );
    p.ellipse([34, 46], 18, 1.5, c.belly);
    for (const x of SEGMENTS) {
      p.polygon(
        [
          [x - 2, 40],
          [x - 1, 20],
          [x + 2, 40],
        ],
        c.accent,
      );
      p.line([x, 46], [x - 1, 58], 3, c.body);
      p.polygon(
        [
          [x - 3, 60],
          [x - 2, 57],
          [x + 1, 58],
        ],
        c.accent,
      );
    }
    p.ellipse([6, 49], 4.5, 4, c.body);
    p.eye([5, 48]);
  },
};
