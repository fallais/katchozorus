import { INK } from "../palette";
import { mix } from "../pixelImage";
import { pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const borealopelta: CreatureArt = {
  palette: { body: "#8c4a30", accent: "#d2ab7e", belly: "#e0cba8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const farSpike = mix(c.accent, INK, 0.25);
    pillarLeg(p, 21, 50, 4, far);
    pillarLeg(p, 41, 50, 4, far);
    p.polygon(
      [
        [20, 42],
        [14, 30],
        [24, 40],
      ],
      farSpike,
    );
    p.polygon(
      [
        [46, 42],
        [58, 45],
        [62, 49],
        [58, 51],
        [46, 52],
      ],
      c.body,
    );
    for (const [x, y] of [
      [52, 45],
      [57, 47],
    ] as const) {
      p.polygon(
        [
          [x - 2, y],
          [x + 1, y - 3],
          [x + 2, y],
        ],
        c.accent,
      );
    }
    p.ellipse([32, 47], 18, 10, c.body);
    p.ellipse([32, 53], 13, 3, c.belly);
    for (const [x, y] of [
      [24, 40],
      [30, 39],
      [36, 39],
      [42, 41],
      [21, 45],
      [27, 44],
      [33, 44],
      [39, 45],
      [45, 46],
    ] as const) {
      p.ellipse([x, y], 2.5, 1.8, c.accent);
    }
    pillarLeg(p, 16, 51, 5, c.body);
    pillarLeg(p, 36, 51, 5, c.body);
    p.polygon(
      [
        [14, 44],
        [5, 36],
        [18, 41],
      ],
      c.accent,
    );
    p.polygon(
      [
        [17, 42],
        [12, 31],
        [21, 40],
      ],
      c.accent,
    );
    p.polygon(
      [
        [3, 51],
        [6, 47],
        [14, 45],
        [18, 50],
        [14, 54],
        [5, 54],
      ],
      c.body,
    );
    p.ellipse([11, 47], 3, 1.5, c.accent);
    p.eye([9, 49]);
  },
};
