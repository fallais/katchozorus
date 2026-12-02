import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";

export const thylacoleo: CreatureArt = {
  palette: { body: "#9c7650", accent: "#4f3826", belly: "#dcc39d" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [22, 44], [20, 58], 6, 5, far);
    taper(p, [44, 44], [46, 58], 7, 5, far);
    p.rect(16, 57, 6, 3, far);
    p.rect(43, 57, 6, 3, far);
    curve(
      p,
      [
        [46, 40],
        [54, 42],
        [59, 48],
        [61, 54],
      ],
      7,
      3,
      c.body,
    );
    p.ellipse([34, 42], 16, 10, c.body);
    p.ellipse([33, 49], 11, 3, c.belly);
    for (const [x, top] of [
      [35, 33],
      [40, 33.5],
      [45, 35.5],
    ] as const) {
      p.polygon(
        [
          [x - 1.5, top],
          [x + 1.5, top],
          [x + 0.5, top + 7],
        ],
        c.accent,
      );
    }
    taper(p, [26, 44], [24, 58], 9, 7, c.body);
    p.rect(19, 56, 9, 4, c.body);
    p.polygon(
      [
        [17, 54],
        [15, 58],
        [19, 56],
      ],
      WHITE,
    );
    taper(p, [48, 44], [50, 58], 9, 6, c.body);
    p.rect(47, 56, 7, 4, c.body);
    p.ellipse([16, 37], 8, 7, c.body);
    p.ellipse([20, 30], 2.5, 2.5, c.body);
    p.polygon(
      [
        [4, 37],
        [10, 34],
        [12, 44],
        [6, 44],
        [4, 41],
      ],
      c.body,
    );
    p.ellipse([5, 36.5], 1.6, 1.2, mix(c.accent, INK, 0.4));
    p.line([5, 41.5], [11, 41.5], 0.8, mix(c.body, INK, 0.5));
    p.eye([13, 35]);
  },
};
