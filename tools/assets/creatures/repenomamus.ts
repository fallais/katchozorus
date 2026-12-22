import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A badger-shaped mammal: long low body on sprawling legs, with a heavy, blunt head. */
export const repenomamus: CreatureArt = {
  palette: { body: "#6b5140", accent: "#33271f", belly: "#c7a983" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    taper(p, [48, 44], [62, 50], 7, 2, c.body);
    taper(p, [42, 48], [45, 57], 7, 5, far);
    p.rect(40, 57, 8, 3, far);
    taper(p, [20, 48], [17, 57], 7, 5, far);
    p.rect(12, 57, 8, 3, far);
    p.polygon(
      [
        [15, 38],
        [22, 33],
        [34, 32],
        [46, 35],
        [53, 41],
        [52, 49],
        [44, 54],
        [24, 54],
        [15, 50],
      ],
      c.body,
    );
    p.ellipse([32, 52], 14, 3, c.belly);
    p.patchColor = c.accent;
    p.polygon(
      [
        [20, 34],
        [34, 32],
        [46, 35],
        [53, 41],
        [44, 39],
        [32, 36],
        [22, 37],
      ],
      c.accent,
    );
    p.patchColor = c.belly;
    taper(p, [47, 46], [50, 57], 9, 6, c.body);
    p.rect(44, 57, 10, 3, c.body);
    taper(p, [25, 47], [23, 57], 8, 6, c.body);
    p.rect(17, 57, 10, 3, c.body);
    p.polygon(
      [
        [1, 41],
        [5, 36],
        [12, 31],
        [20, 31],
        [24, 37],
        [22, 46],
        [13, 48],
        [4, 47],
      ],
      c.body,
    );
    p.ellipse([19, 32], 2.8, 2.6, c.accent);
    p.polygon(
      [
        [3, 45],
        [15, 44],
        [18, 46],
        [13, 49],
        [5, 48],
      ],
      c.belly,
    );
    p.line([3, 44], [14, 43.5], 0.9, mix(c.body, INK, 0.6));
    p.polygon(
      [
        [4, 44],
        [7, 44],
        [5.5, 47],
      ],
      WHITE,
    );
    p.polygon(
      [
        [9, 44],
        [11, 44],
        [10, 46],
      ],
      WHITE,
    );
    p.ellipse([2, 40.5], 1.8, 1.4, INK);
    p.eye([11, 37]);
  },
};
