import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const dimorphodon: CreatureArt = {
  palette: { body: "#3e4756", accent: "#e0862c", belly: "#b9a58c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [36, 37],
        [46, 22],
        [60, 10],
        [58, 20],
        [50, 32],
        [44, 42],
      ],
      mix(c.belly, INK, 0.2),
    );
    p.line([36, 37], [46, 22], 2, far);
    p.line([46, 22], [60, 10], 1.5, far);
    taper(p, [40, 41], [58, 47], 3, 1, c.body);
    p.polygon(
      [
        [56, 47],
        [59, 43],
        [62, 47],
        [59, 50],
      ],
      c.accent,
    );
    p.line([38, 44], [42, 51], 2, far);
    p.ellipse([33, 41], 9, 5, c.body);
    p.ellipse([33, 44], 6, 2, c.belly);
    p.polygon(
      [
        [26, 38],
        [28, 20],
        [38, 3],
        [40, 12],
        [40, 28],
        [40, 44],
      ],
      c.belly,
    );
    p.line([26, 38], [28, 20], 2, c.body);
    p.line([28, 20], [38, 3], 1.5, c.body);
    p.line([34, 45], [36, 52], 2, c.body);
    taper(p, [27, 39], [19, 35], 6, 5, c.body);
    p.polygon(
      [
        [4, 36],
        [8, 29],
        [16, 26],
        [22, 29],
        [23, 36],
        [17, 41],
        [7, 41],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 36],
        [8, 29],
        [12, 28],
        [13, 41],
        [7, 41],
      ],
      c.accent,
    );
    p.line([5, 37], [18, 37], 1, INK);
    p.eye([17, 31]);
  },
};
