import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const tiktaalik: CreatureArt = {
  palette: { body: "#77764a", accent: "#9a6e3e", belly: "#cbbb8c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    taper(p, [24, 50], [28, 58], 4, 3, far);
    p.polygon(
      [
        [27, 57],
        [33, 60],
        [24, 60],
      ],
      mix(c.accent, INK, 0.2),
    );
    p.polygon(
      [
        [34, 46],
        [48, 44],
        [62, 50],
        [58, 54],
        [62, 59],
        [46, 59],
        [40, 56],
      ],
      c.accent,
    );
    p.polygon(
      [
        [16, 41],
        [34, 44],
        [50, 48],
        [62, 53],
        [62, 55],
        [50, 56],
        [34, 56],
        [16, 53],
      ],
      c.body,
    );
    p.ellipse([32, 54], 13, 2, c.belly);
    for (let x = 24; x <= 50; x += 5) {
      p.line([x, 45], [x + 2, 51], 1, mix(c.body, INK, 0.2));
    }
    taper(p, [44, 53], [48, 58], 4, 3, far);
    p.polygon(
      [
        [47, 57],
        [53, 60],
        [44, 60],
      ],
      mix(c.accent, INK, 0.2),
    );
    taper(p, [18, 49], [20, 58], 6, 5, c.body);
    p.polygon(
      [
        [18, 56],
        [28, 58],
        [27, 60],
        [15, 60],
      ],
      c.accent,
    );
    for (const x of [19, 22, 25] as const) {
      p.line([18, 57], [x, 60], 0.8, mix(c.accent, INK, 0.4));
    }
    p.polygon(
      [
        [2, 45],
        [8, 40],
        [18, 39],
        [22, 44],
        [20, 49],
        [4, 49],
      ],
      c.body,
    );
    p.line([2, 47], [14, 47.5], 1, INK);
    p.ellipse([10, 48.5], 6, 1, c.belly);
    p.ellipse([13, 39.5], 3, 2, c.body);
    p.eye([13, 39.5]);
  },
};
