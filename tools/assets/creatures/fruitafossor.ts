import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A tiny digging mammal: hunched body, long probing snout and broad, heavy-clawed forepaws. */
export const fruitafossor: CreatureArt = {
  palette: { body: "#8a6a4a", accent: "#4a3424", belly: "#d4bc98" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.28);
    const claw = mix(c.belly, INK, 0.15);
    taper(p, [50, 46], [60, 52], 5, 2, c.body);
    taper(p, [44, 50], [46, 58], 6, 5, far);
    p.rect(42, 57, 8, 3, far);
    taper(p, [22, 50], [20, 57], 6, 5, far);
    p.polygon(
      [
        [15, 56],
        [23, 56],
        [24, 60],
        [12, 60],
      ],
      far,
    );
    p.polygon(
      [
        [18, 42],
        [26, 32],
        [40, 30],
        [52, 36],
        [54, 46],
        [48, 53],
        [30, 54],
        [20, 52],
      ],
      c.body,
    );
    p.ellipse([34, 51], 12, 3, c.belly);
    const stripe = mix(c.body, INK, 0.2);
    for (const x of [30, 37, 44] as const) p.line([x, 32], [x + 2, 40], 1.5, stripe);
    taper(p, [48, 47], [50, 57], 9, 7, c.body);
    p.rect(45, 57, 10, 3, c.body);
    taper(p, [26, 46], [22, 55], 9, 8, c.body);
    p.polygon(
      [
        [16, 54],
        [26, 54],
        [24, 59],
        [14, 59],
      ],
      c.body,
    );
    for (const x of [11, 15, 19] as const) {
      p.polygon(
        [
          [x + 3, 56],
          [x + 6, 57],
          [x, 60],
        ],
        claw,
      );
    }
    p.polygon(
      [
        [4, 44],
        [10, 38],
        [20, 34],
        [27, 38],
        [26, 47],
        [16, 48],
        [6, 47],
      ],
      c.body,
    );
    p.polygon(
      [
        [1, 45],
        [6, 43],
        [6, 47],
        [2, 47],
      ],
      c.accent,
    );
    p.ellipse([21, 35], 2.5, 2, c.accent);
    p.eye([15, 40]);
  },
};
