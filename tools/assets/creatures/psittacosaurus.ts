import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const psittacosaurus: CreatureArt = {
  palette: { body: "#8c6c44", accent: "#4a3826", belly: "#e2d1a8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const beak = mix(c.belly, INK, 0.35);
    p.ellipse([40, 46], 5, 7, far);
    taper(p, [40, 50], [41, 58], 4, 3, far);
    p.rect(37, 57, 7, 3, far);
    for (const x of [44, 47, 50, 53, 56]) {
      p.line([x, 40], [x + 2, 30 + (x - 44) / 2], 1.5, c.accent);
    }
    p.polygon(
      [
        [40, 39],
        [52, 38],
        [62, 42],
        [62, 44],
        [50, 46],
        [42, 49],
      ],
      c.body,
    );
    p.ellipse([32, 44], 11, 7, c.body);
    p.ellipse([30, 48], 8, 2.5, c.belly);
    p.ellipse([35, 47], 5, 7, c.body);
    taper(p, [35, 51], [33, 58], 5, 3, c.body);
    p.rect(29, 57, 8, 3, c.body);
    taper(p, [24, 44], [20, 51], 3, 2, c.body);
    p.polygon(
      [
        [18, 38],
        [24, 34],
        [28, 42],
        [22, 45],
      ],
      c.body,
    );
    p.ellipse([16, 35], 7, 6, c.body);
    p.polygon(
      [
        [20, 38],
        [25, 42],
        [21, 41],
      ],
      c.accent,
    );
    p.polygon(
      [
        [11, 31],
        [6, 32],
        [4, 36],
        [6, 40],
        [9, 38],
        [12, 38],
      ],
      beak,
    );
    p.eye([15, 33]);
  },
};
