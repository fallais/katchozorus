import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const eoraptor: CreatureArt = {
  palette: { body: "#b0703e", accent: "#5e3a22", belly: "#e6cfa0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [40, 40],
        [50, 39],
        [62, 36],
      ],
      8,
      1.5,
      c.body,
    );
    p.line([33, 44], [30, 51], 3, far);
    p.line([30, 51], [31, 57], 2.5, far);
    p.rect(26, 57, 7, 3, far);
    p.ellipse([33, 41], 10, 6, c.body);
    p.ellipse([31, 44], 7, 2, c.belly);
    for (const x of [30, 35, 40]) p.line([x, 36], [x + 1, 40], 1.5, c.accent);
    p.ellipse([38, 43], 4, 6, c.body);
    p.line([38, 47], [36, 52], 3, c.body);
    p.line([36, 52], [38, 57], 2.5, c.body);
    p.rect(34, 57, 8, 3, c.body);
    p.line([25, 39], [18, 31], 5, c.body);
    p.line([25, 43], [22, 48], 2, c.body);
    p.line([22, 48], [19, 49], 1.5, c.accent);
    p.ellipse([14, 29], 6, 4, c.body);
    p.polygon(
      [
        [3, 30],
        [10, 26],
        [11, 32],
        [5, 32],
      ],
      c.body,
    );
    p.line([4, 31], [12, 31], 1, c.accent);
    p.eye([13, 28]);
  },
};
