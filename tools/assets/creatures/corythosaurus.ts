import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const corythosaurus: CreatureArt = {
  palette: { body: "#4d6a63", accent: "#d2833c", belly: "#cdd0b0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [36, 42], [33, 50], 8, 5, far);
    taper(p, [33, 50], [35, 58], 5, 4, far);
    p.rect(29, 57, 9, 3, far);
    taper(p, [23, 40], [21, 58], 4, 3, far);
    p.rect(18, 57, 6, 3, far);
    taper(p, [46, 35], [62, 29], 11, 2, c.body);
    p.ellipse([35, 38], 15, 10, c.body);
    p.ellipse([32, 44], 10, 4, c.belly);
    p.ellipse([43, 41], 7, 9, c.body);
    taper(p, [42, 48], [40, 53], 7, 5, c.body);
    taper(p, [40, 53], [42, 58], 5, 4, c.body);
    p.rect(36, 57, 10, 3, c.body);
    taper(p, [26, 42], [25, 58], 5, 4, c.body);
    p.rect(22, 57, 7, 3, c.body);
    taper(p, [28, 35], [18, 27], 11, 7, c.body);
    p.polygon(
      [
        [9, 26],
        [10, 18],
        [14, 12],
        [19, 10],
        [23, 12],
        [25, 17],
        [24, 25],
      ],
      c.accent,
    );
    p.polygon(
      [
        [5, 28],
        [11, 24],
        [20, 23],
        [24, 27],
        [20, 32],
        [9, 32],
      ],
      c.body,
    );
    p.ellipse([6, 30], 3.5, 2.5, mix(c.belly, INK, 0.25));
    p.eye([18, 26]);
  },
};
