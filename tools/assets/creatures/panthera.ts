import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** The cave lion as the cave painters drew it: long, pale and without a mane. */
export const panthera: CreatureArt = {
  palette: { body: "#d8c39a", accent: "#7a6248", belly: "#f3ead4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [51, 34],
        [58, 38],
        [59, 46],
        [63, 50],
      ],
      4.5,
      2.6,
      c.body,
    );
    p.ellipse([62, 50], 2.4, 3, c.accent);
    taper(p, [20, 38], [14, 57], 8, 5, far);
    p.rect(8, 57, 9, 3, far);
    taper(p, [46, 40], [53, 49], 9, 5, far);
    taper(p, [53, 49], [51, 58], 5, 4, far);
    p.rect(46, 57, 8, 3, far);
    p.polygon(
      [
        [16, 29],
        [24, 25],
        [31, 27],
        [42, 28],
        [51, 32],
        [54, 39],
        [48, 45],
        [36, 44],
        [26, 46],
        [17, 43],
      ],
      c.body,
    );
    p.ellipse([32, 44], 11, 2.3, c.belly);
    taper(p, [25, 38], [27, 57], 10, 6, c.body);
    p.rect(20, 56, 11, 4, c.body);
    p.ellipse([46, 39], 7.5, 7.5, c.body);
    taper(p, [46, 43], [48, 51], 8, 5, c.body);
    taper(p, [48, 51], [43, 58], 5, 4.5, c.body);
    p.rect(37, 56, 10, 4, c.body);
    taper(p, [21, 33], [14, 28], 13, 11, c.body);
    p.ellipse([17, 19.5], 2.6, 2.6, c.body);
    p.ellipse([17, 20], 1.3, 1.3, c.accent);
    p.ellipse([12.5, 26], 7.8, 7, c.body);
    p.polygon(
      [
        [9, 23],
        [2, 26],
        [1, 31],
        [5, 34],
        [12, 33],
      ],
      c.belly,
    );
    p.polygon(
      [
        [1, 26],
        [5, 25],
        [4, 28.5],
      ],
      c.accent,
    );
    p.line([3, 30.5], [9, 31], 0.8, c.accent);
    p.patchColor = c.accent;
    p.line([10.5, 26], [8, 30], 1, c.accent);
    p.patchColor = c.belly;
    p.eye([11, 24]);
  },
};
