import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const placerias: CreatureArt = {
  palette: { body: "#9a6c55", accent: "#efe2c2", belly: "#d4ad8c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [54, 42], [61, 47], 5, 2, c.body);
    taper(p, [24, 46], [22, 57], 8, 7, far);
    p.rect(17, 57, 9, 3, far);
    taper(p, [46, 46], [48, 57], 8, 7, far);
    p.rect(43, 57, 9, 3, far);
    p.ellipse([36, 41], 20, 13, c.body);
    p.ellipse([35, 50], 15, 4, c.belly);
    for (const x of [30, 37, 44]) p.line([x, 30], [x - 1, 34], 1.5, mix(c.body, INK, 0.3));
    taper(p, [48, 47], [50, 57], 10, 8, c.body);
    p.rect(45, 57, 10, 3, c.body);
    taper(p, [22, 45], [18, 51], 10, 8, c.body);
    taper(p, [18, 51], [20, 57], 8, 7, c.body);
    p.rect(13, 57, 11, 3, c.body);
    p.polygon(
      [
        [5, 44],
        [3, 36],
        [8, 30],
        [17, 28],
        [24, 33],
        [24, 43],
        [14, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [9, 43],
        [11, 53],
        [14, 43],
      ],
      c.accent,
    );
    p.polygon(
      [
        [3, 38],
        [8, 38],
        [8, 45],
        [5, 47],
        [2, 43],
      ],
      mix(c.body, INK, 0.35),
    );
    p.eye([14, 33]);
  },
};
