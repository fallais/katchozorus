import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const cynognathus: CreatureArt = {
  palette: { body: "#7a6450", accent: "#efe6cf", belly: "#c9ad8a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const stripe = mix(c.body, INK, 0.3);
    taper(p, [49, 42], [61, 49], 6, 2, c.body);
    taper(p, [27, 46], [25, 52], 6, 5, far);
    taper(p, [25, 52], [24, 57], 5, 4, far);
    p.rect(20, 57, 7, 3, far);
    taper(p, [45, 46], [47, 52], 7, 5, far);
    taper(p, [47, 52], [45, 57], 5, 4, far);
    p.rect(42, 57, 7, 3, far);
    p.ellipse([37, 42], 15, 9, c.body);
    p.ellipse([35, 48], 11, 2.5, c.belly);
    for (const x of [32, 37, 42]) p.line([x, 34], [x + 1, 38], 1.5, stripe);
    taper(p, [47, 45], [51, 52], 9, 6, c.body);
    taper(p, [51, 52], [49, 57], 6, 5, c.body);
    p.rect(45, 57, 8, 3, c.body);
    taper(p, [27, 45], [23, 52], 8, 6, c.body);
    taper(p, [23, 52], [22, 57], 6, 5, c.body);
    p.rect(17, 57, 8, 3, c.body);
    taper(p, [28, 40], [20, 37], 11, 10, c.body);
    p.polygon(
      [
        [5, 41],
        [18, 40],
        [23, 43],
        [16, 46],
        [7, 45],
      ],
      mix(c.body, INK, 0.15),
    );
    p.polygon(
      [
        [1, 38],
        [3, 34],
        [10, 31],
        [19, 30],
        [25, 33],
        [26, 40],
        [18, 41],
        [2, 41],
      ],
      c.body,
    );
    p.line([3, 40], [19, 41], 1, mix(c.body, INK, 0.45));
    for (const [x, width, length] of [
      [5, 4, 8],
      [14, 3, 4],
    ] as const) {
      p.polygon(
        [
          [x, 39],
          [x + width / 2, 39 + length],
          [x + width, 39],
        ],
        c.accent,
      );
    }
    p.eye([17, 34]);
  },
};
