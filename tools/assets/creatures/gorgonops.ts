import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const gorgonops: CreatureArt = {
  palette: { body: "#8c5a3a", accent: "#efe6cf", belly: "#cfa178" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [46, 40], [62, 50], 6, 2, c.body);
    taper(p, [24, 44], [24, 57], 5, 4, far);
    p.rect(20, 57, 7, 3, far);
    taper(p, [42, 44], [44, 57], 6, 4, far);
    p.rect(40, 57, 7, 3, far);
    p.ellipse([34, 40], 15, 8, c.body);
    p.ellipse([32, 45], 11, 2.5, c.belly);
    for (const x of [30, 36, 42]) p.line([x, 33], [x - 2, 39], 1.5, mix(c.body, INK, 0.35));
    taper(p, [44, 42], [48, 50], 8, 5, c.body);
    taper(p, [48, 50], [47, 57], 5, 4, c.body);
    p.rect(42, 57, 8, 3, c.body);
    taper(p, [22, 42], [20, 57], 6, 4, c.body);
    p.rect(15, 57, 8, 3, c.body);
    taper(p, [26, 37], [18, 33], 10, 8, c.body);
    p.polygon(
      [
        [4, 37],
        [18, 36],
        [22, 39],
        [16, 42],
        [6, 41],
      ],
      mix(c.body, INK, 0.15),
    );
    p.polygon(
      [
        [2, 33],
        [4, 30],
        [12, 28],
        [20, 27],
        [25, 31],
        [24, 36],
        [17, 38],
        [3, 37],
      ],
      c.body,
    );
    p.polygon(
      [
        [7, 36],
        [9, 47],
        [12, 36],
      ],
      c.accent,
    );
    p.eye([16, 30]);
  },
};
