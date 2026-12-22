import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const mononykus: CreatureArt = {
  palette: { body: "#c98a4b", accent: "#8c3a22", belly: "#f1dcb2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.28);
    const legs = mix(c.accent, INK, 0.25);
    curve(
      p,
      [
        [38, 33],
        [48, 31],
        [61, 34],
      ],
      8,
      2,
      c.body,
    );
    p.polygon(
      [
        [50, 30],
        [62, 26],
        [63, 39],
        [51, 34],
      ],
      c.accent,
    );
    taper(p, [36, 38], [42, 46], 5, 3, far);
    taper(p, [42, 46], [38, 58], 2.4, 1.8, legs);
    p.rect(33, 58, 7, 2, legs);
    p.ellipse([33, 34], 10, 7.5, c.body);
    p.ellipse([29, 38], 7, 3, c.belly);
    p.ellipse([36, 36], 5.5, 6.5, c.body);
    taper(p, [35, 40], [39, 47], 5, 3, c.body);
    taper(p, [39, 47], [34, 58], 2.6, 2, legs);
    p.rect(28, 58, 8, 2, legs);
    taper(p, [26, 37], [21, 40], 4.5, 4, c.body);
    p.polygon(
      [
        [22, 38],
        [15, 41],
        [13, 45],
        [18, 43.5],
        [23, 42],
      ],
      mix(c.belly, INK, 0.45),
    );
    curve(
      p,
      [
        [27, 31],
        [21, 26],
        [19, 18],
        [16, 13],
      ],
      6,
      4,
      c.body,
    );
    p.ellipse([15, 12], 4.6, 3.8, c.body);
    p.polygon(
      [
        [13, 9.5],
        [4, 13],
        [4, 14.5],
        [13, 15.5],
      ],
      c.belly,
    );
    p.polygon(
      [
        [15, 8],
        [21, 5],
        [20, 10],
      ],
      c.accent,
    );
    p.eye([15, 11.5]);
  },
};
