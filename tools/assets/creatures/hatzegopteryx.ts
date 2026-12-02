import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const hatzegopteryx: CreatureArt = {
  palette: { body: "#7a6858", accent: "#b85a3c", belly: "#d9c7a4" },
  draw: (p, c) => {
    const bone = mix(c.body, INK, 0.2);
    p.polygon(
      [
        [40, 36],
        [50, 26],
        [62, 16],
        [57, 28],
        [50, 36],
        [44, 42],
      ],
      mix(c.belly, INK, 0.2),
    );
    p.line([40, 36], [50, 26], 2, bone);
    p.line([50, 26], [62, 16], 1.5, bone);
    taper(p, [42, 42], [54, 50], 3, 2, c.body);
    p.ellipse([38, 40], 8, 5, c.body);
    p.polygon(
      [
        [34, 36],
        [22, 28],
        [2, 22],
        [10, 30],
        [18, 36],
        [32, 44],
      ],
      c.belly,
    );
    p.line([34, 36], [22, 28], 2, c.body);
    p.line([22, 28], [2, 22], 1.5, c.body);
    taper(p, [34, 40], [26, 40], 9, 8, c.body);
    p.polygon(
      [
        [21, 35],
        [30, 39],
        [29, 46],
        [21, 51],
        [9, 54],
        [12, 48],
        [16, 41],
      ],
      c.accent,
    );
    p.line([11, 53], [27, 45], 1, mix(c.accent, INK, 0.5));
    p.ellipse([27, 39], 5.5, 5, c.body);
    p.eye([26, 38]);
  },
};
