import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const eudimorphodon: CreatureArt = {
  palette: { body: "#4f7a78", accent: "#e0a040", belly: "#d6e0c8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [32, 37],
        [50, 9],
        [54, 11],
        [52, 28],
        [42, 40],
      ],
      c.belly,
    );
    p.line([32, 37], [52, 9], 2, far);
    p.line([34, 40], [54, 46], 1.5, c.body);
    p.polygon(
      [
        [51, 46],
        [56, 41],
        [62, 46],
        [56, 51],
      ],
      c.accent,
    );
    p.line([33, 42], [36, 49], 2, far);
    p.line([30, 42], [32, 49], 2, c.body);
    p.ellipse([30, 39], 7, 4, c.body);
    p.polygon(
      [
        [28, 37],
        [9, 11],
        [5, 13],
        [10, 30],
        [22, 42],
        [33, 42],
      ],
      c.belly,
    );
    p.line([28, 37], [7, 12], 2.5, c.body);
    p.line([25, 38], [20, 38], 4, c.body);
    p.polygon(
      [
        [3, 40],
        [12, 36],
        [20, 34],
        [23, 38],
        [18, 42],
        [4, 42],
      ],
      c.body,
    );
    p.line([4, 41], [17, 40], 1, c.accent);
    for (const x of [5, 8, 11]) {
      p.polygon(
        [
          [x, 41],
          [x + 1, 43],
          [x + 2, 41],
        ],
        c.belly,
      );
    }
    p.eye([18, 37]);
  },
};
