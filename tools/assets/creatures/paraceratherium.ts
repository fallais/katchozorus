import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { taper } from "./parts";

export const paraceratherium: CreatureArt = {
  palette: { body: "#8c7c6a", accent: "#62554a", belly: "#b8a993" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [29, 32], [29, 58], 7, 5, far);
    taper(p, [49, 32], [50, 58], 7, 5, far);
    p.rect(26, 57, 6, 3, far);
    p.rect(47, 57, 6, 3, far);
    p.line([56, 26], [59, 38], 2, c.accent);
    p.ellipse([42, 28], 17, 11, c.body);
    p.ellipse([41, 35], 12, 3, c.belly);
    taper(p, [34, 32], [33, 58], 8, 5, c.body);
    taper(p, [54, 32], [55, 58], 8, 5, c.body);
    p.rect(30, 57, 7, 3, c.body);
    p.rect(52, 57, 7, 3, c.body);
    taper(p, [31, 25], [15, 14], 13, 9, c.body);
    p.polygon(
      [
        [16, 9],
        [18, 5],
        [20, 10],
      ],
      c.accent,
    );
    p.ellipse([13, 14], 8, 5.5, c.body);
    p.polygon(
      [
        [3, 12],
        [8, 10],
        [10, 19],
        [5, 21],
        [3, 18],
      ],
      c.body,
    );
    p.line([4, 18.5], [8, 18.5], 0.8, mix(c.body, INK, 0.5));
    p.eye([12, 12]);
  },
};
