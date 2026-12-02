import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const coelophysis: CreatureArt = {
  palette: { body: "#9a9468", accent: "#4d5236", belly: "#e0dcb4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [44, 36],
        [53, 35],
        [62, 31],
      ],
      6,
      1.5,
      c.body,
    );
    p.line([38, 40], [35, 49], 3, far);
    p.line([35, 49], [37, 57], 2, far);
    p.rect(32, 57, 7, 3, far);
    p.ellipse([37, 37], 9, 5, c.body);
    p.ellipse([36, 40], 6, 1.5, c.belly);
    for (const x of [33, 38, 43]) p.line([x, 33], [x - 1, 37], 1.5, c.accent);
    p.ellipse([42, 39], 3.5, 6, c.body);
    p.line([42, 43], [40, 50], 3, c.body);
    p.line([40, 50], [43, 57], 2, c.body);
    p.rect(40, 57, 7, 3, c.body);
    curve(
      p,
      [
        [30, 35],
        [24, 31],
        [21, 25],
        [18, 21],
      ],
      4.5,
      3,
      c.body,
    );
    p.line([30, 38], [27, 43], 1.5, c.body);
    p.polygon(
      [
        [2, 21],
        [12, 17],
        [20, 17],
        [21, 21],
        [16, 23],
        [3, 23],
      ],
      c.body,
    );
    p.line([3, 22], [15, 22], 1, c.accent);
    p.eye([16, 19]);
  },
};
