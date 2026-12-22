import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const tupandactylus: CreatureArt = {
  palette: { body: "#5a4a52", accent: "#e08a2e", belly: "#efd9b0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const membrane = mix(c.body, c.accent, 0.3);
    p.polygon(
      [
        [34, 40],
        [44, 24],
        [61, 14],
        [58, 26],
        [55, 34],
        [46, 40],
        [40, 47],
      ],
      mix(membrane, INK, 0.3),
    );
    taper(p, [35, 40], [45, 24], 3, 2.4, far);
    taper(p, [45, 24], [61, 14], 2.4, 1, far);
    taper(p, [38, 47], [41, 58], 3, 2, far);
    p.rect(37, 58, 6, 2, far);
    p.ellipse([33, 43], 7, 6, c.body);
    p.ellipse([31, 46], 5, 2.5, c.belly);
    taper(p, [33, 47], [32, 58], 3.5, 2, c.body);
    p.rect(27, 58, 7, 2, c.body);
    p.polygon(
      [
        [31, 40],
        [38, 30],
        [54, 32],
        [63, 42],
        [52, 43],
        [46, 48],
        [36, 48],
      ],
      membrane,
    );
    taper(p, [31, 40], [38, 30], 4, 3, c.body);
    taper(p, [38, 30], [62, 41], 3, 1, c.body);
    taper(p, [29, 40], [22, 32], 6, 5, c.body);
    p.polygon(
      [
        [11, 28],
        [9, 14],
        [13, 3],
        [18, 8],
        [24, 12],
        [31, 18],
        [37, 26],
        [29, 27],
        [23, 29],
      ],
      c.accent,
    );
    p.patchColor = c.belly;
    p.polygon(
      [
        [14, 25],
        [13, 14],
        [15, 9],
        [20, 15],
        [27, 21],
        [22, 25],
      ],
      c.belly,
    );
    p.line([10, 27], [12.5, 4], 1.6, mix(c.accent, INK, 0.45));
    p.ellipse([20, 29], 5.5, 4, c.body);
    p.polygon(
      [
        [18, 26],
        [9, 27],
        [4, 33],
        [6, 35],
        [11, 33],
        [19, 33],
      ],
      mix(c.belly, c.accent, 0.4),
    );
    p.line([5, 33.5], [17, 31], 0.7, INK);
    p.eye([20, 28]);
  },
};
