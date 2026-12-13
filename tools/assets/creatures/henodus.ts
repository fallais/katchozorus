import { taper } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const henodus: CreatureArt = {
  palette: { body: "#7c8a6a", accent: "#c9b98a", belly: "#ddd3b0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const plate = mix(c.accent, INK, 0.3);
    taper(p, [50, 48], [58, 52], 5, 2, c.body);
    taper(p, [22, 50], [15, 57], 6, 4, far);
    taper(p, [46, 50], [53, 57], 6, 4, far);
    p.ellipse([35, 46], 20, 10, c.accent);
    p.polygon(
      [
        [15, 47],
        [18, 38],
        [28, 35],
        [42, 35],
        [52, 38],
        [55, 47],
      ],
      c.accent,
    );
    for (const x of [22, 30, 38, 46]) p.line([x, 37], [x + 1, 47], 1, plate);
    p.line([16, 42], [54, 42], 1, plate);
    p.rect(15, 47, 40, 5, c.belly);
    p.line([15, 47], [55, 47], 1, plate);
    taper(p, [26, 51], [18, 58], 7, 5, c.body);
    taper(p, [44, 51], [51, 58], 7, 5, c.body);
    taper(p, [17, 45], [9, 44], 7, 6, c.body);
    p.polygon(
      [
        [1, 47],
        [1, 40],
        [5, 38],
        [11, 39],
        [12, 47],
      ],
      c.body,
    );
    p.line([1, 45], [10, 45], 1, mix(c.body, INK, 0.45));
    p.eye([7, 41]);
  },
};
