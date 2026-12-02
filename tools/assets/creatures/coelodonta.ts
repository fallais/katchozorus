import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

const COAT: readonly Point[] = [
  [18, 34],
  [24, 26],
  [30, 23],
  [38, 27],
  [48, 29],
  [56, 33],
  [59, 40],
  [58, 48],
  [54, 52],
  [51, 47],
  [47, 53],
  [43, 48],
  [39, 53],
  [35, 48],
  [31, 53],
  [27, 48],
  [23, 52],
  [20, 46],
  [17, 44],
];

export const coelodonta: CreatureArt = {
  palette: { body: "#8a6a46", accent: "#3a3027", belly: "#b8976c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.rect(22, 46, 6, 12, far);
    p.rect(21, 57, 8, 3, far);
    p.rect(46, 46, 6, 12, far);
    p.rect(45, 57, 8, 3, far);
    p.line([57, 38], [61, 44], 2, c.accent);
    p.polygon(COAT, c.body);
    p.polygon(
      [
        [26, 44],
        [36, 46],
        [48, 45],
        [42, 49],
        [34, 48],
        [28, 48],
      ],
      c.belly,
    );
    p.rect(27, 46, 7, 11, c.body);
    p.rect(26, 56, 9, 4, c.body);
    p.rect(50, 46, 7, 11, c.body);
    p.rect(49, 56, 9, 4, c.body);
    p.polygon(
      [
        [7, 40],
        [12, 34],
        [20, 33],
        [24, 38],
        [23, 46],
        [18, 50],
        [10, 50],
        [6, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [18, 33],
        [20, 28],
        [22, 34],
      ],
      c.body,
    );
    p.polygon(
      [
        [6, 43],
        [2, 26],
        [5, 26],
        [11, 41],
      ],
      c.accent,
    );
    p.polygon(
      [
        [11, 38],
        [11, 31],
        [13, 31],
        [15, 37],
      ],
      c.accent,
    );
    p.eye([16, 39]);
  },
};
