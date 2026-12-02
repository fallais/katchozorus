import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const oviraptor: CreatureArt = {
  palette: { body: "#3f5a63", accent: "#d97a2b", belly: "#cfc8b2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const feathers = mix(c.body, INK, 0.4);
    taper(p, [34, 42], [30, 49], 6, 3, far);
    taper(p, [30, 49], [33, 58], 3, 2, far);
    p.rect(26, 58, 8, 2, far);
    p.polygon(
      [
        [44, 34],
        [62, 26],
        [62, 40],
        [46, 42],
      ],
      feathers,
    );
    p.polygon(
      [
        [40, 34],
        [56, 33],
        [56, 36],
        [40, 42],
      ],
      c.body,
    );
    p.ellipse([34, 39], 10, 8, c.body);
    p.ellipse([31, 43], 6, 3, c.belly);
    p.ellipse([39, 43], 5, 6, c.body);
    taper(p, [38, 47], [35, 52], 5, 3, c.body);
    taper(p, [35, 52], [38, 58], 3, 2, c.body);
    p.rect(32, 58, 9, 2, c.body);
    p.polygon(
      [
        [26, 37],
        [18, 25],
        [23, 22],
        [30, 33],
      ],
      c.body,
    );
    p.polygon(
      [
        [29, 36],
        [21, 41],
        [18, 49],
        [22, 47],
        [24, 50],
        [26, 46],
        [29, 48],
        [32, 41],
      ],
      feathers,
    );
    p.line([28, 37], [21, 43], 2, c.body);
    p.line([21, 43], [18, 46], 1, c.body);
    p.ellipse([15, 16], 4, 5, c.accent);
    p.ellipse([18, 22], 5, 4.5, c.body);
    p.polygon(
      [
        [10, 25],
        [11, 19],
        [15, 18],
        [16, 26],
        [12, 27],
      ],
      mix(c.belly, INK, 0.45),
    );
    p.eye([19, 21]);
  },
};
