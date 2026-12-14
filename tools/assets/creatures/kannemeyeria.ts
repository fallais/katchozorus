import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const kannemeyeria: CreatureArt = {
  palette: { body: "#7c7656", accent: "#efe2c2", belly: "#bdb28c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [55, 42], [62, 48], 5, 2, c.body);
    taper(p, [26, 46], [24, 57], 8, 7, far);
    p.rect(19, 57, 9, 3, far);
    taper(p, [47, 46], [49, 57], 8, 7, far);
    p.rect(44, 57, 9, 3, far);
    p.ellipse([38, 40], 19, 12, c.body);
    p.ellipse([37, 48.5], 14, 3.5, c.belly);
    for (const x of [33, 40, 47]) p.line([x, 30], [x - 1, 34], 1.5, mix(c.body, INK, 0.3));
    taper(p, [49, 46], [51, 57], 10, 8, c.body);
    p.rect(46, 57, 10, 3, c.body);
    taper(p, [24, 44], [20, 51], 10, 8, c.body);
    taper(p, [20, 51], [22, 57], 8, 7, c.body);
    p.rect(15, 57, 11, 3, c.body);
    taper(p, [27, 36], [20, 33], 11, 11, c.body);
    p.polygon(
      [
        [1, 41],
        [1, 35],
        [5, 26],
        [13, 21],
        [21, 24],
        [24, 31],
        [22, 40],
        [12, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [0, 35],
        [4, 34],
        [6, 42],
        [2, 44],
      ],
      mix(c.body, INK, 0.4),
    );
    p.polygon(
      [
        [9, 41],
        [10, 48],
        [13, 41],
      ],
      c.accent,
    );
    p.eye([14, 28]);
  },
};
