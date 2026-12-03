import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const dryosaurus: CreatureArt = {
  palette: { body: "#8aa05a", accent: "#4e6a34", belly: "#e0dcb0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const beak = mix(c.belly, INK, 0.35);
    curve(
      p,
      [
        [40, 31],
        [50, 30],
        [62, 29],
      ],
      7,
      1.5,
      c.body,
    );
    for (const x of [48, 53]) p.line([x, 28.5], [x + 0.5, 31], 1.5, c.accent);
    p.ellipse([40, 36], 4, 6.5, far);
    taper(p, [40, 41], [44, 49], 4, 2.5, far);
    taper(p, [44, 49], [42, 58], 2.5, 2, far);
    p.rect(38, 57, 7, 3, far);
    taper(p, [26, 35], [24, 41], 2.5, 2, far);
    p.ellipse([34, 34], 10, 5.5, c.body);
    p.ellipse([32, 37.5], 7, 2, c.belly);
    p.ellipse([36, 36], 5, 7.5, c.body);
    for (const x of [34, 38]) p.line([x, 29.5], [x + 0.5, 32], 1.5, c.accent);
    taper(p, [36, 41], [40, 50], 4.5, 3, c.body);
    taper(p, [40, 50], [37, 58], 3, 2, c.body);
    p.rect(32, 57, 9, 3, c.body);
    p.polygon(
      [
        [24, 30],
        [20, 24],
        [17, 19],
        [21, 19],
        [24, 24],
        [30, 30],
        [28, 37],
      ],
      c.body,
    );
    taper(p, [25, 36], [23, 42], 3, 2, c.body);
    p.ellipse([16, 19], 4.5, 3.5, c.body);
    p.polygon(
      [
        [14, 17],
        [9, 19],
        [8, 22],
        [14, 22.5],
      ],
      c.body,
    );
    p.polygon(
      [
        [9.5, 19],
        [7, 20],
        [7, 22],
        [10, 22.5],
      ],
      beak,
    );
    p.eye([16, 18]);
  },
};
