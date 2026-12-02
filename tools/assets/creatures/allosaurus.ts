import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const allosaurus: CreatureArt = {
  palette: { body: "#a8683a", accent: "#5c2f1c", belly: "#e0bc8e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [40, 27],
        [62, 20],
        [62, 24],
        [46, 41],
        [40, 40],
      ],
      c.body,
    );
    taper(p, [31, 40], [29, 57], 5, 3, far);
    p.rect(24, 57, 9, 3, far);
    p.line([22, 37], [19, 43], 2.5, far);
    p.ellipse([33, 34], 13, 9, c.body);
    p.ellipse([31, 38], 10, 4, c.belly);
    p.ellipse([39, 38], 6, 10, c.body);
    taper(p, [39, 44], [37, 57], 5, 4, c.body);
    p.rect(31, 57, 10, 3, c.body);
    taper(p, [26, 32], [18, 24], 9, 7, c.body);
    p.polygon(
      [
        [2, 25],
        [5, 21],
        [15, 18],
        [22, 19],
        [24, 25],
        [20, 30],
        [4, 30],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 28],
        [19, 28],
        [17, 30],
        [5, 30],
      ],
      c.belly,
    );
    p.polygon(
      [
        [13, 19],
        [15, 14],
        [18, 19],
      ],
      c.accent,
    );
    p.polygon(
      [
        [5, 21],
        [9, 18],
        [12, 20],
      ],
      c.accent,
    );
    p.line([25, 38], [21, 44], 2.5, c.body);
    p.polygon(
      [
        [19, 43],
        [17, 47],
        [22, 45],
      ],
      INK,
    );
    p.eye([16, 22]);
  },
};
