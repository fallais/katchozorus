import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const compsognathus: CreatureArt = {
  draw: (p, c) => {
    p.line([36, 42], [62, 30], 4, c.body);
    p.line([32, 46], [30, 57], 3, mix(c.body, INK, 0.25));
    p.rect(25, 57, 7, 2, mix(c.body, INK, 0.25));
    p.line([36, 46], [38, 57], 3, c.body);
    p.rect(35, 57, 7, 2, c.body);
    p.ellipse([32, 40], 10, 7, c.body);
    p.ellipse([30, 43], 6, 3, c.belly);
    p.line([25, 38], [18, 28], 4, c.body);
    p.ellipse([14, 26], 7, 4, c.body);
    p.polygon(
      [
        [4, 27],
        [10, 24],
        [10, 29],
      ],
      c.body,
    );
    p.line([26, 42], [24, 47], 2, c.body);
    p.line([34, 34], [36, 46], 1, c.accent);
    p.line([38, 35], [40, 44], 1, c.accent);
    p.eye([13, 25]);
  },
};
