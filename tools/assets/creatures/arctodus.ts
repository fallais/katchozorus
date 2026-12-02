import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { taper } from "./parts";

const COAT: readonly Point[] = [
  [18, 30],
  [24, 22],
  [32, 21],
  [42, 24],
  [52, 26],
  [58, 32],
  [58, 40],
  [55, 44],
  [51, 41],
  [47, 45],
  [42, 41],
  [37, 45],
  [32, 41],
  [27, 45],
  [22, 41],
  [18, 38],
];

export const arctodus: CreatureArt = {
  palette: { body: "#5c4231", accent: "#2f241c", belly: "#8f6e53" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    taper(p, [24, 38], [22, 58], 7, 6, far);
    taper(p, [48, 38], [50, 58], 8, 6, far);
    p.rect(17, 57, 8, 3, far);
    p.rect(46, 57, 7, 3, far);
    p.polygon(COAT, c.body);
    p.polygon(
      [
        [28, 36],
        [38, 38],
        [48, 37],
        [42, 41],
        [36, 40],
        [30, 40],
      ],
      c.belly,
    );
    taper(p, [29, 38], [27, 57], 9, 7, c.body);
    p.rect(21, 56, 10, 4, c.body);
    taper(p, [52, 36], [54, 57], 9, 7, c.body);
    p.rect(50, 56, 8, 4, c.body);
    p.ellipse([16, 29], 8, 7, c.body);
    p.ellipse([19, 22], 2.6, 2.6, c.body);
    p.polygon(
      [
        [5, 28],
        [10, 25],
        [12, 35],
        [6, 35],
        [5, 32],
      ],
      mix(c.body, c.belly, 0.6),
    );
    p.ellipse([5.5, 28.5], 1.6, 1.3, c.accent);
    p.line([6, 33], [11, 33], 0.8, mix(c.body, INK, 0.5));
    p.eye([13, 27]);
  },
};
