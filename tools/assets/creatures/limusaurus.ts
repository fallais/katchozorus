import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** Slender and long-legged, with a small beaked head on a long neck and stubby arms. */
export const limusaurus: CreatureArt = {
  palette: { body: "#7a7448", accent: "#c98a3a", belly: "#d8cfa0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [40, 36],
        [50, 34],
        [58, 30],
        [63, 26],
      ],
      7,
      2,
      c.body,
    );
    taper(p, [33, 42], [30, 51], 5, 3, far);
    taper(p, [30, 51], [31, 57], 3, 2.5, far);
    p.rect(26, 57, 8, 3, far);
    p.ellipse([34, 37], 10, 7, c.body);
    p.ellipse([32, 40], 7, 3, c.belly);
    for (const x of [30, 34, 38, 42]) p.line([x, 31], [x + 2, 37], 1.5, c.accent);
    p.ellipse([39, 39], 5, 7, c.body);
    taper(p, [39, 44], [36, 52], 5, 3, c.body);
    taper(p, [36, 52], [37, 57], 3, 2.5, c.body);
    p.rect(32, 57, 9, 3, c.body);
    curve(
      p,
      [
        [27, 35],
        [21, 28],
        [17, 21],
      ],
      7,
      4,
      c.body,
    );
    p.polygon(
      [
        [6, 21],
        [10, 17],
        [17, 16],
        [21, 19],
        [19, 23],
        [9, 24],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 22],
        [9, 20],
        [10, 24],
        [6, 24],
      ],
      c.accent,
    );
    p.line([10, 23], [17, 22], 1, c.belly);
    p.line([26, 39], [23, 42], 2, c.body);
    p.eye([14, 19]);
  },
};
