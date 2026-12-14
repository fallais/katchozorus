import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const estemmenosuchus: CreatureArt = {
  palette: { body: "#8c5c46", accent: "#d9c398", belly: "#cfa47e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const horn = c.accent;
    const hornShade = mix(c.accent, INK, 0.3);
    taper(p, [53, 40], [62, 47], 6, 2, c.body);
    taper(p, [25, 44], [24, 57], 9, 8, far);
    p.rect(19, 57, 10, 3, far);
    taper(p, [47, 46], [48, 57], 9, 8, far);
    p.rect(43, 57, 10, 3, far);
    p.ellipse([38, 39], 18, 12.5, c.body);
    p.ellipse([37, 48], 14, 3.5, c.belly);
    taper(p, [49, 45], [51, 57], 11, 9, c.body);
    p.rect(46, 57, 11, 3, c.body);
    taper(p, [24, 41], [21, 57], 11, 9, c.body);
    p.rect(15, 57, 11, 3, c.body);
    p.polygon(
      [
        [4, 44],
        [3, 36],
        [7, 28],
        [15, 25],
        [23, 27],
        [26, 34],
        [24, 43],
        [14, 47],
      ],
      c.body,
    );
    p.line([4, 43], [14, 45], 1, mix(c.body, INK, 0.45));
    p.polygon(
      [
        [14, 26],
        [15, 20],
        [12, 15],
        [15, 14],
        [18, 18],
        [21, 14],
        [24, 15],
        [21, 20],
        [21, 27],
      ],
      horn,
    );
    p.polygon(
      [
        [7, 29],
        [5, 23],
        [8, 22],
        [11, 25],
        [12, 29],
      ],
      hornShade,
    );
    p.ellipse([9, 39], 3.5, 3, horn);
    p.ellipse([20, 37], 2.5, 2, hornShade);
    p.eye([14, 32]);
  },
};
