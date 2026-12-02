import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const iguanodon: CreatureArt = {
  palette: { body: "#76705a", accent: "#e6d8ae", belly: "#b9ad8a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [24, 34], [20, 44], 4, 3, far);
    p.ellipse([45, 42], 6, 9, far);
    taper(p, [45, 47], [47, 57], 5, 4, far);
    p.rect(44, 57, 8, 3, far);
    p.polygon(
      [
        [42, 30],
        [52, 30],
        [62, 31],
        [62, 34],
        [52, 40],
        [44, 44],
      ],
      c.body,
    );
    p.polygon(
      [
        [16, 24],
        [26, 22],
        [40, 28],
        [48, 34],
        [46, 46],
        [34, 48],
        [24, 42],
      ],
      c.body,
    );
    p.polygon(
      [
        [24, 40],
        [34, 46],
        [42, 46],
        [34, 43],
      ],
      c.belly,
    );
    p.ellipse([39, 42], 7, 10, c.body);
    taper(p, [38, 48], [36, 57], 6, 4, c.body);
    p.rect(31, 57, 10, 3, c.body);
    taper(p, [22, 32], [16, 42], 5, 4, c.body);
    p.ellipse([15, 43], 3, 2.5, c.body);
    p.polygon(
      [
        [11, 44],
        [9, 34],
        [15, 41],
      ],
      c.accent,
    );
    p.polygon(
      [
        [3, 21],
        [8, 16],
        [15, 14],
        [21, 18],
        [20, 24],
        [4, 25],
      ],
      c.body,
    );
    p.eye([14, 18]);
  },
};
